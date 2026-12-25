// Bulgaria work permit (long service page, 2,500+ words). Written 25 Dec 2026 from official pages opened that day:
//   Bulgarian Administrative Register (iisda.government.bg), service 238 "Authorisation of long-term residence of foreigners",
//     record 21815: item 25 (single permit, Art. 24i of the Foreigners in the Republic of Bulgaria Act: no fee at filing,
//     110 leva at issue, three years or the contract term, Employment Agency opinion within 15 days, 20 days to apply for the
//     visa, renewal two months before expiry, employer documents), item 32 (EU Blue Card, Art. 33k: up to 5 years, 110 leva),
//     item 26 (seasonal worker, Art. 24k: 90 days to 9 months, 110 leva), item 34 (intra-corporate transfer, Art. 33p:
//     10 leva + 200 / 500 leva), general part (appeal within 14 days). The register still shows amounts in leva.
//   State Gazette (dv.parliament.bg) No. 108 of 1 Dec 2026: Act amending the Foreigners in the Republic of Bulgaria Act,
//     adopted 18 Nov 2026 (transposes Directive (EU) 2024/1233): Art. 24i new paras 20 and 22-24 (unemployment 3 / 6 months,
//     change of employer after 6 months), para 18 (90 days + 30), para 3 (first-time applicants outside Bulgaria), para 5
//     (employer's declaration on headcount), Art. 26(12) (appeal does not suspend), Art. 12(2) of the Labour Migration and
//     Labour Mobility Act (compensation). The text has no separate "enters into force" clause, so the page gives no start date.
//   Ministry of Labour and Social Policy (mlsp.government.bg): copy of the Labour Migration and Labour Mobility Act, amended
//     to State Gazette 52 of 27 June 2025: Art. 7 (20% / 35% cap, equal conditions, one employer, place and post), Art. 11,
//     Art. 15, Art. 17 (EU Blue Card: degree or experience, 1.5 times the average wage, contract of 6 months or more),
//     Art. 24-29 (seasonal work), Art. 31-32 (intra-corporate transfer).
//   EU Immigration Portal (home-affairs.ec.europa.eu), Bulgaria: "Employed worker", "Highly-qualified worker", "Seasonal
//     worker", "Intra-corporate transferee", all dated 1 April 2025 (15-day search, address within five days, long-term
//     residence after five years). Its one-year validity for the single permit is older than the register and is not used.
//   Ministry of Foreign Affairs of Bulgaria (mfa.bg): Consulate General in Dubai (type D by appointment at the consular
//     section, admission hours, area served); "2_Visa_D.pdf" and "VISA_TYPE_D.pdf" (documents, UAE residents only, interview,
//     18-month passport, EUR 30,000 insurance); consular fees (EUR 100, not refunded); type D document list published by a
//     Bulgarian consulate (mfa.bg/bg/5686: four documents for single permit and EU Blue Card cases).
//   VFS Global, Bulgaria in the UAE (one-pager): long-term visa applicants apply directly at the embassy or consulate.
//   Ministry of Economy and Industry (mi.government.bg): "Hiring employees who are foreign nationals", updated 18 June 2025
//     (visa decision within 35 working days, residence document BGN 45 to 225, notice to the Labour Inspectorate in 7 days).
//   General Labour Inspectorate (gli.government.bg): employment agency activities (no fees from jobseekers).
//   European Commission (trade.ec.europa.eu), 28 Jan 2026: Bulgaria adopted the euro on 1 Jan 2026, EUR 1 = BGN 1.95583.
// Not stated because no official page opened today gives it: the Employment Agency's own page (az.government.bg) and the
//   Migration Directorate's site (mvr.bg) did not open; the minimum wage for 2026 or 2027; fines for working without a permit;
//   whether the Embassy in Abu Dhabi accepts type D applications; a visa decision time on an MFA page.
// No blog guide on Bulgaria work permits exists on this site (checked 25 Dec 2026). Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-25',
  lead: `A Bulgaria work permit is, for most jobs, the Single Permit for Residence and Work: one document that lets a worker from outside the EU live in Bulgaria and work for one named employer. The employer starts the application in Bulgaria, and the Migration Directorate decides after an opinion from the Employment Agency. UAE residents then apply in person for a long-stay type D visa at the Consulate General of Bulgaria in Dubai, where the visa fee is EUR 100 as of December 2026. Efficient Group of Companies checks your offer against the published rules and prepares your side of the file.`,
  sections: [
    {
      h: `Bulgaria work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `One permit: the Single Permit for Residence and Work covers both the stay and the job. It is issued by the Migration Directorate of Bulgaria's Ministry of Interior after a positive written opinion from the Employment Agency.`,
        `Who applies: the employer or a person it authorises files the application in Bulgaria. You cannot start it yourself from Dubai.`,
        `Validity: the Bulgarian Administrative Register says the permit is issued for three years, or for the length of the contract if that is shorter.`,
        `Permit fee: nothing at filing and 110 leva when the permit is issued, according to the register. Bulgaria has used the euro since 1 January 2026, and at the fixed rate that is about EUR 56.`,
        `Visa: after the approval you have 20 days to apply for a type D visa. The fee is EUR 100, and it is not refunded if the visa is refused.`,
        `Where: type D applications are booked and filed directly at the consular section of the Consulate General of Bulgaria in Dubai, not at the visa application centre.`,
        `Time: the law gives the Bulgarian procedure 90 days from filing, with 30 more days in complex cases. The visa step comes after that.`,
        `New in December 2026: a law published on 1 December 2026 lets a permit holder change employer after six months and gives time to find new work after a job ends.`,
      ],
    },
    {
      h: `Who is our Bulgaria work permit service for?`,
      list: [
        `UAE residents who already have a job offer from an employer in Bulgaria and want it checked before they resign or pay anything.`,
        `Applicants whose employer has received the approval and who now need the type D visa file prepared for the consulate in Dubai.`,
        `Graduates and experienced professionals who want to know whether their offer fits the EU Blue Card instead of the single permit.`,
        `People offered seasonal work in hotels or farming who want to know which costs the employer has to carry.`,
        `Workers who need certificates translated and legalised, and their UAE paperwork closed before they travel.`,
      ],
      note: `We work for the applicant, from Dubai. We are a private consultancy: not an employer or sponsor in Bulgaria, not a recruiter for jobs overseas and not a government office. We do not sell job offers.`,
    },
    {
      h: `Which Bulgaria work permit types are there?`,
      p: `"Work permit" is everyday language. Bulgarian law has several permits that allow work, and the right one depends on the job. The Administrative Register and the Labour Migration and Labour Mobility Act describe them as follows:`,
      list: [
        `Single Permit for Residence and Work: the standard route for a job with a Bulgarian employer under a fixed-term contract. It is issued for three years or for the contract term, and costs 110 leva at issue.`,
        `EU Blue Card: for highly qualified work. The Act asks for a degree from a programme of at least three years, a gross salary at least 1.5 times the average wage in Bulgaria and a contract of six months or longer. For some information technology jobs, three years of experience in the last seven can replace the degree, and for other posts five years of professional experience can.`,
        `Seasonal worker permit: for seasonal work of 90 days to nine months in any 12-month period, in sectors on a list approved by the labour minister. The EU Immigration Portal names tourism and agriculture.`,
        `Seasonal work of up to 90 days: no permit of this kind. The employer registers the work with the Employment Agency by a declaration.`,
        `Intra-corporate transfer permit: for a manager, specialist or trainee sent by a company outside the EU to its entity in Bulgaria. Managers and specialists can stay up to three years and trainees up to one year.`,
      ],
      note: `The register says the EU Blue Card is issued for up to five years and for no less than 24 months, or for the contract term plus three months when the contract is shorter than 24 months. If your offer says only "Bulgaria work visa", ask the employer which of these permits it is applying for.`,
    },
    {
      h: `What must the employer in Bulgaria prove?`,
      p: `The permit depends on the employer as much as on you. Article 7 of the Labour Migration and Labour Mobility Act sets conditions for access to the Bulgarian labour market:`,
      list: [
        `A cap on foreign staff: workers from outside the EU must not be more than 20% of the employer's average headcount over the previous 12 months. For small and medium-sized enterprises the cap is 35%.`,
        `Equal conditions: the pay and working conditions offered must not be less favourable than those of Bulgarian citizens in the same category of work.`,
        `A suitable worker: you must have the specialist knowledge, skills and professional experience the post needs.`,
        `A real search: the register lists a justification for the hire, the job advertisements and the reasons for not hiring a local or EU candidate among the employer's documents. The EU Immigration Portal's page for Bulgaria, dated April 2025, describes this as an active search over the past 15 days.`,
        `No recent dismissals: the employer must not have dismissed, on its own initiative in the last three months, local workers who could have filled the post.`,
      ],
      note: `The Act lifts the cap for EU Blue Card, seasonal and intra-corporate transfer cases, and for a few groups such as guest lecturers, performing artists and athletes. For an ordinary single permit it applies, so a small employer with many foreign staff may not be able to add one more.`,
    },
    {
      h: `How do we check a Bulgaria job offer before you pay anyone?`,
      list: [
        `Which permit is it for? We ask the employer's side to name the permit type and the article of the law, not just "work visa".`,
        `Who files it? The application is filed in Bulgaria, by the employer or a person the employer authorises. Ask who that is, and ask for proof that it was filed.`,
        `Is there a fixed-term contract and a job description? Both are on the register's list of employer documents, certified by the employer.`,
        `Does the employer have room under the cap? The law published on 1 December 2026 asks the employer to declare its average headcount and its number of non-EU workers over the last 12 months.`,
        `Do your documents match the post? Your education and qualification papers must fit the job, and the register asks for them legalised and translated at the first application.`,
        `What were you asked to pay? The published government amounts are small: 110 leva for the permit and EUR 100 for the visa. The General Labour Inspectorate of Bulgaria states that employment intermediaries may not collect fees from jobseekers, directly or indirectly.`,
      ],
      note: `We read these points from the papers you show us. We cannot confirm an offer with the Bulgarian authorities, and we tell you plainly when an offer does not match the published rules.`,
    },
    {
      h: `How does the single permit procedure work in Bulgaria?`,
      p: `The steps below come from the Administrative Register entry for Article 24i of the Foreigners in the Republic of Bulgaria Act, with the changes published in State Gazette No. 108 of 1 December 2026:`,
      list: [
        `The employer or its authorised person files a written application at the Migration Directorate or a regional unit of the Ministry of Interior, and gives an email address for correspondence.`,
        `A first-time applicant with no right of residence in Bulgaria must be outside the country when the application is made.`,
        `If a paper is missing, the authority gives notice and the employer has seven days to put it right.`,
        `The Migration Directorate sends the file to the Employment Agency within 14 days, and the Agency gives its written opinion within 15 days.`,
        `After a positive opinion the employer is told, and you then have 20 days to apply for the type D visa.`,
        `You enter Bulgaria with the visa and present your documents at the Migration Directorate. The register says the director decides within three days of receiving them.`,
        `The permit is then issued, and the 110 leva fee is paid at that stage.`,
      ],
      note: `The EU Immigration Portal adds that you must report your address of residence within five days of arrival. Bulgaria's Ministry of Economy and Industry says a worker may start only after receiving the residence document, and that the employer notifies the General Labour Inspectorate within seven days of the actual start.`,
    },
    {
      h: `Where do UAE residents apply for the Bulgaria type D visa?`,
      p: `According to the Ministry of Foreign Affairs of Bulgaria and the page of its Consulate General in Dubai, as of December 2026:`,
      list: [
        `Type D applications are filed directly at the consular section of the Consulate General in Dubai, on Jumeira Road. The appointment is booked through the electronic booking platform linked on the consulate's page.`,
        `VFS Global handles short-stay type C visas only. Its UAE page says applicants for a long-term visa apply directly at the embassy or consulate.`,
        `Applications are accepted only with a prior appointment. The consular section admits applicants on Monday, Wednesday, Thursday and Friday from 9:30 am to 1:30 pm, and not on Tuesday.`,
        `Only people with a UAE residence permit can apply for a long-term visa at the Consulate General in Dubai. Anyone else needs written permission from the Bulgarian foreign ministry.`,
        `A personal interview is required. The ministry states that no exception is made for long-stay visas.`,
        `You may apply no earlier than three months before the planned journey.`,
      ],
      note: `The consulate's page says it serves Dubai and the Northern Emirates. If you live in Abu Dhabi, ask the Embassy of Bulgaria in Abu Dhabi where to file before you book: its page did not show this when we checked.`,
    },
    {
      h: `Which documents do you need?`,
      p: `There are two files: the one your employer submits in Bulgaria, which includes some of your papers, and the one you hand in at the consulate. From the Administrative Register and the foreign ministry's lists:`,
      list: [
        `For the employer's file, from you: a copy of your passport, a criminal record certificate (first application), proof of housing in Bulgaria, and your education and qualification documents, legalised and translated.`,
        `For the employer's file, from the employer: the justification and job advertisements, the declaration on headcount, a declaration on working conditions, and the certified fixed-term contract with the job description.`,
        `Regulated professions: proof that you may practise the profession in Bulgaria, and in some cases a recognition certificate for your degree.`,
        `Health insurance: valid for at least three months, to cover the time until the permit is issued, if you are not yet covered by Bulgarian health insurance.`,
        `For the visa: the application form with a recent colour photo, and your passport. The consulate's document sheet asks for a passport valid for at least 18 months with two empty pages.`,
        `For the visa: the letter from the Migration Directorate confirming the positive opinion on access to the labour market.`,
        `For the visa: medical insurance for the whole stay with cover of at least EUR 30,000, from an insurer licensed in the EU, including repatriation and emergency hospital care.`,
      ],
      note: `The consulate's general sheet for type D visas also lists proof of accommodation, proof of funds, a police clearance certificate from your home country or country of residence, and Bulgarian translations with legalisation of all documents. A shorter list is published for single permit and EU Blue Card cases. When you book, confirm with the consulate which list it applies to you. We prepare for the longer one unless it tells you otherwise.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: free first conversation. You show us the offer and tell us about your qualifications and your current UAE status.`,
        `Step 2: we tell you which permit type the offer fits and which published conditions the employer and you must meet.`,
        `Step 3: you receive a written document list and a quotation that separates official fees from our service fee.`,
        `Step 4: we arrange legalisation and Bulgarian translation of your certificates, so that the employer can file complete papers in Bulgaria.`,
        `Step 5: the employer files the application. If the authority asks for a missing paper, we help you supply your part inside the seven days.`,
        `Step 6: when the positive opinion arrives, we prepare your visa file at once, because the 20 days are short. You book your own appointment at the consulate and we guide you through the booking.`,
        `Step 7: you attend the interview in person, hand in the file and pay the visa fee.`,
        `Step 8: after the visa is issued, we help with your UAE paperwork before you travel, if you ask us.`,
      ],
      note: `We do not promise an approval or a date. The permit is decided in Bulgaria and the visa by the consulate, and no consultant has a say in either.`,
    },
    {
      h: `How much does a Bulgaria work permit cost?`,
      p: `As of December 2026, from the Administrative Register, the foreign ministry's fee page and the Ministry of Economy and Industry:`,
      list: [
        `Single permit: no fee for the application, and 110 leva when a permit of up to three years is issued.`,
        `In euro: the register still shows leva. The European Commission gives the fixed rate as EUR 1 = BGN 1.95583, so 110 leva is about EUR 56.24 by our arithmetic.`,
        `Type D visa: EUR 100. The ministry states that the charge is not refunded if the visa is refused.`,
        `Residence document: the Ministry of Economy and Industry's page, last updated in June 2025, gives BGN 45 to BGN 225 depending on a regular, fast or express service. That is roughly EUR 23 to EUR 115 at the fixed rate.`,
        `EU Blue Card and seasonal worker permit: also 110 leva at issue, according to the register.`,
        `Intra-corporate transfer: 10 leva at filing, then 200 leva for up to six months or 500 leva for up to one year.`,
        `Insurance, translation and legalisation: charged per policy and per document. We confirm the amounts before we start.`,
        `Our service fee: quoted in writing and shown separately from every official fee.`,
      ],
      note: `The two main government amounts, permit and visa, come to about EUR 156 (our arithmetic, not an official total). We found no official AED amount for the type D visa, so ask the consulate how it takes payment. A request for thousands of dirhams "for the permit" is not a government fee.`,
    },
    {
      h: `How long does a Bulgaria work permit take?`,
      list: [
        `The procedure in Bulgaria: the law published on 1 December 2026 says it is carried out within 90 days of filing, and can be extended by 30 days in complex cases.`,
        `Inside that time: 14 days for the Migration Directorate to send the file on, and 15 days for the Employment Agency's opinion.`,
        `Your window for the visa: 20 days from the notice to the employer.`,
        `The visa decision: the foreign ministry's pages we opened give no time for type D. The Ministry of Economy and Industry's page says within 35 working days of filing.`,
        `After entry: three days for the director's decision once the documents are in, then the card. The economy ministry's page gives three working days to 30 calendar days for the residence document, depending on the service chosen.`,
        `EU Blue Card: the register says the whole procedure may not take longer than three months.`,
      ],
      note: `These are legal limits and published figures, not promises. Plan your notice at your UAE job only after the visa is in your passport.`,
    },
    {
      h: `Can I change employer or stay if I lose my job in Bulgaria?`,
      p: `The permit names one employer, and the Labour Migration and Labour Mobility Act says you may work only for that employer, in the place and post on the permit. The amending law in State Gazette No. 108 of 1 December 2026 adds rights that many older guides do not mention:`,
      list: [
        `Change of employer: allowed after you have worked for the first employer for at least six months. The new employer, its authorised person or you apply to the Migration Directorate in person.`,
        `Earlier change: possible if the Labour Inspectorate holds information on violations by the first employer.`,
        `Change of post with the same employer: also after at least six months in the post, by the same procedure.`,
        `Losing the job: unemployment is not a reason to withdraw the permit if it adds up to no more than three months during the permit, or six months if you have held the permit for more than two years.`,
        `What you must do: register with the Employment Agency within seven working days of the end of the job, and tell the Migration Directorate within three days of registering. A holder who does not give this notice can lose the permit.`,
        `If the employer is at fault: when access to the labour market is withdrawn through the employer's fault, the employer owes the worker compensation.`,
      ],
      note: `The published text does not give a separate starting date for these rules, so ask the Migration Directorate or the employer's lawyer how they apply to a permit issued earlier. Separately, the register says the employer reports a change or the end of the job to the Migration Directorate within three days.`,
    },
    {
      h: `What are the rules after you arrive in Bulgaria?`,
      list: [
        `Address: report where you live within five days of arrival, according to the EU Immigration Portal.`,
        `Starting work: only after you have the residence document, according to the Ministry of Economy and Industry.`,
        `Renewal: file the application no later than two months before your permitted stay ends. If the permit runs out during the procedure, you may stay until the decision.`,
        `Staying in Bulgaria matters: under the December 2026 law, an extension can be refused if you stayed in the country for less than half of the previous period, with some exceptions.`,
        `The visa: a type D visa allows a stay of up to 180 days and several entries, and it is cancelled once the residence permit is issued.`,
        `Long-term residence: the EU Immigration Portal says you can apply after five years of legal residence, with no more than six months in a row, and ten months in total, outside Bulgaria.`,
        `Seasonal work: the employer pays your transport both ways and your health insurance, may not take these costs from your pay, and must provide or arrange suitable housing.`,
      ],
      note: `Bulgaria is part of the Schengen area, but the permit is for work in Bulgaria. It does not let you take a job in another EU country.`,
    },
    {
      h: `What can I do if the application is refused?`,
      p: `The Administrative Register says a decision on long-term residence can be appealed within 14 days of receiving it, first to the higher administrative authority and then to the administrative court. The EU Immigration Portal gives the same 14 days for single permit decisions. The December 2026 law adds that an appeal against a refused single permit does not suspend the refusal, so you cannot travel or work on the strength of an appeal. A visa refusal is a separate decision of the consulate, and the EUR 100 fee is not returned. Send us the refusal on the day you receive it. We read it with you, and if a paper was missing we say honestly whether a new application is the better route than an appeal.`,
    },
    {
      h: `Which UAE paperwork should I prepare before I leave?`,
      list: [
        `Keep your UAE residence valid until the type D visa is in your passport. The consulate in Dubai accepts long-term visa applications only from UAE residents.`,
        `Certificates: degrees, diplomas and experience letters must be legalised and translated into Bulgarian for the employer's file. Our <a href="/documents-clearing-services/">documents clearing</a> team arranges attestation and translation.`,
        `Criminal record certificate: the employer's file needs one at the first application, and the consulate's general sheet asks for a police clearance from your home country or your country of residence.`,
        `Passport: renew it early if it has less than 18 months left or fewer than two empty pages.`,
        `Leaving your UAE job: when you are ready to travel, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes with Bulgaria work permit applications`,
      list: [
        `Paying someone to "apply for the permit" without proof that the employer has filed in Bulgaria. Only the employer or a person it authorises can file.`,
        `Booking at the visa application centre for a type D visa, which is filed at the consulate itself.`,
        `Missing the 20 days to apply for the visa after the positive opinion.`,
        `A passport with less than 18 months of validity.`,
        `Certificates that are not legalised or not translated into Bulgarian.`,
        `Insurance with cover below EUR 30,000, or from an insurer not licensed in the EU.`,
        `An employer that is already at its 20% or 35% cap.`,
        `Applying on a UAE visit visa, without UAE residence and without the ministry's written permission.`,
        `Resigning in the UAE before the visa is issued.`,
        `After a job ends in Bulgaria, forgetting to register with the Employment Agency and to notify the Migration Directorate in time.`,
      ],
    },
    {
      h: `Checklist before your consulate appointment`,
      list: [
        `Permit type named in writing by the employer`,
        `Letter from the Migration Directorate with the positive opinion`,
        `Appointment booked on the consulate's platform, inside the 20 days`,
        `Visa application form and a recent colour photo`,
        `Passport valid for 18 months or more, with two empty pages, and copies`,
        `Medical insurance of at least EUR 30,000 for the whole stay`,
        `Proof of accommodation in Bulgaria`,
        `Proof of funds and the police clearance certificate, if the consulate asks for the general list`,
        `Bulgarian translations and legalisation of your documents`,
        `Emirates ID and UAE residence visa copies`,
        `EUR 100 for the visa fee, in the form of payment the consulate accepts`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For Bulgaria we tell you which permit your offer fits, check the papers against the published rules, arrange legalisation, translation and insurance, prepare the type D visa file and guide you through booking your own appointment. We are not an employer or a sponsor in Bulgaria and we do not sell job offers. Every application is decided by the Bulgarian authorities, so we do not promise a result or a date. We also assist with the <a href="/romania-work-permit/">Romania work permit</a>, the <a href="/crotia-work-permit/">Croatia work permit</a> and the <a href="/poland-work-permit/">Poland work permit</a>, and with a <a href="/bulgaria-visa/">Bulgaria visa</a> for a short visit.`,
    },
    {
      h: `Bulgaria work permit: frequently asked questions`,
      html: faq([
        [`What is the Bulgaria work permit called?`, `For most jobs it is the Single Permit for Residence and Work. It is one document that covers both your stay and your job with one named employer. The Migration Directorate issues it after a positive opinion from the Employment Agency. Highly qualified workers can use the EU Blue Card instead.`],
        [`Can I apply for a Bulgaria work permit myself from Dubai?`, `No. The employer in Bulgaria, or a person it authorises, files the application at the Migration Directorate. Your own part is to supply your documents for that file and then to apply in person for the type D visa at the Consulate General of Bulgaria in Dubai.`],
        [`How much does a Bulgaria work permit cost?`, `The government amounts are small. The Administrative Register shows no fee at filing and 110 leva, about EUR 56, when the permit is issued. The type D visa costs EUR 100 as of December 2026. Insurance, translation, legalisation and our service fee are separate and quoted in writing.`],
        [`How long does a Bulgaria work permit take from the UAE?`, `The law gives the procedure in Bulgaria 90 days from filing, plus 30 days in complex cases. You then have 20 days to apply for the visa, and the Ministry of Economy and Industry says a visa decision comes within 35 working days. These are published limits, not promises.`],
        [`Where do I apply for the Bulgaria type D visa in the UAE?`, `At the consular section of the Consulate General of Bulgaria in Dubai, with an appointment booked on its electronic platform. The visa application centre handles short-stay visas only. You need a UAE residence permit, and a personal interview is required for every long-stay visa.`],
        [`How long is the Bulgaria single permit valid?`, `It is issued for three years, or for the length of your contract if that is shorter, according to the Bulgarian Administrative Register. To renew it, the application must be filed no later than two months before your permitted stay ends.`],
        [`Can I change employer in Bulgaria?`, `Yes, under the law published on 1 December 2026, after at least six months with the first employer. The new employer or you apply to the Migration Directorate. An earlier change is possible when the Labour Inspectorate holds information on violations by the first employer.`],
        [`Do you provide jobs in Bulgaria?`, `No. We do not provide jobs or act as an employer or sponsor in Bulgaria. We check the offer you already have, tell you which permit it fits and prepare your documents and visa file. Never pay anyone for a job offer itself.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://iisda.government.bg/adm_services/services/service_provision/21815`, `Bulgarian Administrative Register: Authorisation of long-term residence of foreigners (in Bulgarian)`],
        [`https://dv.parliament.bg/DVWeb/showMaterialDV.jsp?idMat=247729`, `State Gazette No. 108 of 1 December 2026: Act amending the Foreigners in the Republic of Bulgaria Act (in Bulgarian)`],
        [`https://www.mlsp.government.bg/uploads/78/sdrmi/za-trudovata-migratsiya-i-trudovata-mobilnost.pdf`, `Ministry of Labour and Social Policy: Labour Migration and Labour Mobility Act (in Bulgarian)`],
        [`https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/employed-worker-bulgaria_en`, `EU Immigration Portal: Employed worker in Bulgaria`],
        [`https://mfa.bg/en/embassies/uaegc`, `Ministry of Foreign Affairs of Bulgaria: Consulate General in Dubai`],
        [`https://www.mfa.bg/upload/99380/2_Visa_D.pdf`, `Ministry of Foreign Affairs of Bulgaria: Long-stay visa type D, documents`],
        [`https://mfa.bg/en/services-travel/consular-services/fees`, `Ministry of Foreign Affairs of Bulgaria: Consular fees`],
        [`https://www.mi.government.bg/en/general/naemane-na-slujiteli-grajdani-na-drugi-darjavi/`, `Ministry of Economy and Industry of Bulgaria: Hiring employees who are foreign nationals`],
        [`https://www.vfsglobal.com/one-pager/Bulgaria/UAE/english/index.html`, `VFS Global: Bulgaria visa in the UAE`],
      ]),
    },
  ],
};

export default page;
