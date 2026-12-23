// Hungary work permit (long service page, 2,500+ words). Written 22 Dec 2026 from official pages opened that day:
//   National Directorate-General for Aliens Policing (oif.gov.hu) factsheets: "Residence permit for the purpose of employment"
//     (edited 10 Mar 2026), "Residence permit for guest workers" (20 Feb 2026), "Residence permit for Hungarian Card" (3 Mar 2026),
//     "Single application procedure" (5 Dec 2025), "Procedural fees" (3 Mar 2026), "Obligations of the employer and host
//     organization regarding third-country nationals" (3 Mar 2026), "Reporting obligations" (28 Feb 2025), "Residence permit for
//     the purpose of intra-corporate transfer" (5 Dec 2025) and "Frequently asked questions".
//   Embassy of Hungary in Abu Dhabi (abudhabi.mfa.gov.hu): "Visa information".
//   VFS Global, Hungary in the UAE (vfsglobal.com one-pager): D category residence permit, employment: fees and photo rules.
//   Embassy of Hungary in Doha (doha.mfa.gov.hu): "Long term visa (D visa)" (general steps at a consulate, appeal fee).
//   u.ae "Justice eServices and updates" (police clearance certificate channels).
// The list of countries for the employment permit (Annex 1 of Government Decree 450/2024) is a rule of Hungarian law, quoted
//   from the immigration authority and the embassy. It is not a condition set by this company. Re-check it at every review.
// Not stated because no official page opened today gives it: the EU Blue Card salary threshold, the seasonal permit details
//   (the factsheet did not load), and a list of refusal grounds. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-22',
  lead: `A Hungary work permit is a residence permit that also gives the right to work for one named employer, and it is decided in Hungary by the National Directorate-General for Aliens Policing in a single application procedure. UAE residents apply in person through the Hungary visa application centres in Dubai or Abu Dhabi, or at the Embassy of Hungary in Abu Dhabi for some permit types. Hungary has several work-based permits with different conditions, so Efficient Group of Companies first checks which one is open to you and then helps you prepare the file. The consular fee is EUR 110 as of December 2026.`,
  sections: [
    {
      h: `Hungary work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `One application: you do not get a separate work permit first. The residence permit application covers the right to work and the entry visa, according to Hungary's immigration authority.`,
        `Who decides: the National Directorate-General for Aliens Policing, in Hungary. The consulate receives the file and issues the entry visa after approval.`,
        `Where you apply: the Embassy of Hungary in Abu Dhabi says most applications go through VFS Global in Abu Dhabi or Dubai, and that you can apply in the UAE only if you are a citizen or resident here.`,
        `Fee: EUR 110 for issuing a residence permit and the entry visa to collect it, when filed at a consulate. The VFS page for the UAE shows AED 476 for the employment category, plus a service charge of AED 172.80.`,
        `Time: the procedure has an administrative time limit of 21 days, with a decision within 60 or 70 days of filing depending on the permit. The embassy says that in practice it usually takes two to four months.`,
        `Entry: after approval you receive a single-entry type D visa, valid for three months, for a stay of up to 30 days, and you collect the permit in Hungary.`,
        `Important: not every permit type is open to every applicant. Check this before you pay anyone.`,
      ],
    },
    {
      h: `Who is our Hungary work permit service for?`,
      list: [
        `UAE residents with a job offer from Hungary who want to know which permit type their offer fits.`,
        `Professionals with a degree or a specialist qualification who are looking at the Hungarian Card or the EU Blue Card.`,
        `Staff of international companies who are being transferred to a Hungarian branch.`,
        `People who were offered a "Hungary work visa" by an agent and want it checked against the official rules before paying.`,
        `Applicants who need their file prepared for the visa application centre, and their UAE paperwork closed afterwards.`,
      ],
      note: `We work for the applicant, from Dubai. We are a private consultancy, not an employer or sponsor in Hungary, not a recruiter for jobs overseas and not a government office. We do not sell job offers.`,
    },
    {
      h: `Which Hungary work permit types are there, and which one is open to you?`,
      p: `Hungary has several residence permits that allow work. The immigration authority's factsheets describe them as follows:`,
      list: [
        `Residence permit for the purpose of employment: for actual work under an employment contract. Hungarian law limits it to citizens of the countries listed in Annex 1 of Government Decree 450/2024. As of December 2026 the authority lists three: Georgia, Armenia and the Philippines.`,
        `Residence permit for guest workers: for work at a "preferential employer" or a qualified temporary work agency. The authority's questions and answers page states that, under the same decree, there are currently no countries whose citizens may be employed with this permit.`,
        `Hungarian Card: for work that needs a higher qualification named in a ministerial decree, and for professional athletes and coaches, performers and film workers. The factsheet has no list of countries.`,
        `EU Blue Card: for highly qualified work, proved by a degree or certificate from higher education. For some information technology jobs, three years of relevant experience in the last seven years is accepted instead.`,
        `Intra-corporate transfer permit: for a manager, specialist or trainee whom a company outside the EU sends to its Hungarian entity.`,
        `Seasonal employment permit: a separate permit for seasonal work, which does not need a higher qualification.`,
      ],
      note: `The Embassy of Hungary in Abu Dhabi says the same about the employment permit: since 1 January 2025, new applications from citizens of other countries will "most likely be refused". These are Hungary's rules, not ours, and the list can change. If your case does not fit the employment permit, the routes to look at are the Hungarian Card, the EU Blue Card and the intra-corporate transfer.`,
    },
    {
      h: `What is the single application procedure?`,
      p: `"Hungary work permit" is everyday language. In law it is a single permit: one application that authorises a stay of more than 90 days and an employment relationship with one specific employer. According to the immigration authority:`,
      list: [
        `The holder may work for the employer named on the permit.`,
        `For most work permits, the government office checks inside the same procedure whether the job is supported by Hungary's employment policy. You do not apply to a labour office yourself.`,
        `That opinion is due within 10 days, or 8 days in some cases, and this time is not counted in the procedure's own time limit.`,
        `Because the permit is tied to the employer, a change of employer means a new application. For the employment permit, the same applies to a change of position or workplace.`,
      ],
      note: `This is why the employer's details must be right from the first day: the permit is built on them.`,
    },
    {
      h: `Who qualifies for the Hungarian Card, the EU Blue Card or a company transfer?`,
      list: [
        `Hungarian Card: you need a preliminary agreement or work contract for a job that requires a higher qualification, and a certificate of that qualification. It can also be given to an owner or managing director who does actual work in the company. It is issued for up to three years and can be extended for three more.`,
        `EU Blue Card: you prove a high level of education with a degree or certificate from tertiary education. A document that is not in English needs an official Hungarian translation. The embassy accepts EU Blue Card applications only at the embassy itself, with an appointment booked by email.`,
        `Intra-corporate transfer: your contract or assignment letter must show at least three months of continuous employment with the group immediately before the transfer. The permit lasts up to three years for managers and specialists and up to one year for trainees. These applications are also filed at the embassy only.`,
      ],
      note: `The salary level for the EU Blue Card is not on the official pages we opened in December 2026, so we do not print a figure. We confirm the current threshold with you before you rely on it.`,
    },
    {
      h: `How do we check a Hungary job offer before you pay anyone?`,
      list: [
        `Which permit is it for? An offer that says "work visa" without naming the permit type is not enough. We ask the employer's side to name it.`,
        `Are you eligible for that type? We compare your case with the conditions above, including the decree list for the employment permit.`,
        `Who is the employer? For a guest worker permit, the employer must be a preferential employer or a qualified temporary work agency registered in Hungary.`,
        `Is there a preliminary agreement? The authority asks for a preliminary agreement on establishing employment, or a document on an existing employment relationship.`,
        `Who provides accommodation? The file needs proof of it, such as a lease or the employer's certificate that it will provide housing.`,
        `What were you asked to pay? Official fees are published and small. Compare any larger request with them and ask what the rest is for.`,
      ],
      note: `We read these points from the papers you show us. We cannot confirm an offer with the Hungarian authorities, and we tell you plainly when an offer does not match the published rules.`,
    },
    {
      h: `Where do UAE residents apply for a Hungary work permit?`,
      p: `According to the Embassy of Hungary in Abu Dhabi, as of December 2026:`,
      list: [
        `Most applications are submitted at VFS Global: in Abu Dhabi at The Mall, World Trade Centre, Level B2, and in Dubai at Wafi Mall, first floor.`,
        `EU Blue Card, intra-corporate transfer, guest investor, National Card and self-employment applications are submitted at the embassy only, with an appointment booked by email.`,
        `You can apply in the UAE only if you are a citizen or a resident of the UAE.`,
        `A facial photo and fingerprints are taken for the permit, so you attend in person.`,
      ],
      note: `The Hungarian online platform Enter Hungary is used for applications made inside Hungary, for extensions and by employers. An application lodged at a consulate is not submitted electronically.`,
    },
    {
      h: `Which documents do you need?`,
      p: `The immigration authority lists these for the employment and guest worker permits, and the other permits follow the same pattern:`,
      list: [
        `A valid passport. The authority sets the permit's end date so that the passport stays valid for at least three months after it, so a short passport means a short permit.`,
        `One facial photograph. The VFS page asks for a colour photo on a white background, 35 to 40 mm wide and no more than six months old.`,
        `Proof of the purpose of stay: the preliminary agreement on establishing employment, or a document on the existing employment relationship.`,
        `Proof of means of subsistence: the same agreement, a bank certificate or statement in your name, or a document on regular income.`,
        `Proof of accommodation in Hungary: a lease contract, proof of ownership, a paid booking, or the employer's certificate that it provides accommodation.`,
        `Proof of health insurance, or of the means to pay for healthcare.`,
        `Proof that you can leave: the passport, plus a ticket or the money to buy one.`,
        `For the Hungarian Card and EU Blue Card: the certificate of your higher education or qualification.`,
        `For a company transfer: the assignment letter and proof that the two companies belong to the same group.`,
      ],
      note: `VFS publishes a checklist for each category, and the centre works from it. We prepare your file against the current checklist for your permit type.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: free first conversation. You show us the offer and tell us about your qualifications and current UAE status.`,
        `Step 2: we tell you which permit type the offer fits, and whether the published conditions for it match your case.`,
        `Step 3: we give you a written document list and a quotation that separates official fees from our service fee.`,
        `Step 4: we arrange translations, attestation of certificates and insurance, and check the employer's papers you received.`,
        `Step 5: you book your own appointment at the visa application centre, or by email with the embassy for the embassy-only permits. We guide you through the booking.`,
        `Step 6: you submit the file in person, give your biometrics and pay the fees.`,
        `Step 7: the immigration authority in Hungary decides. If it asks for more documents, we help you answer in time.`,
        `Step 8: after approval you receive the type D visa. If you ask us, we then help with your UAE paperwork before you travel.`,
      ],
      note: `We do not promise an approval or a date. The decision is made in Hungary, and no consultant has a say in it.`,
    },
    {
      h: `How much does a Hungary work permit cost?`,
      p: `As of December 2026, from the immigration authority's fee page and the VFS page for the UAE:`,
      list: [
        `Residence permit and the entry visa to collect it, filed at a consulate: EUR 110.`,
        `The same fee as shown by VFS in the UAE for the employment category: AED 476. VFS notes that fees follow the current exchange rate.`,
        `VFS service charge for this category: AED 172.80, including 5% VAT, payable in cash or by card and not refundable.`,
        `Appeal against a refusal, filed at a consulate: EUR 160.`,
        `Extension, which is only possible inside Hungary: HUF 26,000.`,
        `A first application made inside Hungary: HUF 39,000 in person, or HUF 26,000 through Enter Hungary.`,
        `Translations, attestation and insurance: charged per document and per policy. We confirm the amounts before we start.`,
        `Our service fee: quoted in writing and shown separately from every official fee.`,
      ],
      note: `Add the two official amounts and a standard application through VFS comes to about AED 649 (our arithmetic from the figures above, not an official total). Anything far above that is not a government fee.`,
    },
    {
      h: `How long does a Hungary work permit take?`,
      list: [
        `Administrative time limit: 21 days. Time spent supplying missing documents is not counted.`,
        `Decision on the merits: within 60 days of filing for a guest worker permit, and within 70 days for the employment permit, the Hungarian Card and the intra-corporate transfer permit.`,
        `What the embassy says: the legal figure is 21 days, and "de facto this usually takes 2-4 months".`,
        `What VFS says: from a minimum of two weeks up to six months for a complete file.`,
        `Entry visa: valid for three months. If you do not enter Hungary within three months of the approval, the approval lapses.`,
      ],
      note: `These are official ranges, not promises. Plan your notice at your UAE job only after the visa is in your passport.`,
    },
    {
      h: `What are the rules after you arrive in Hungary?`,
      list: [
        `Collecting the permit: the type D visa allows a stay of up to 30 days, in which you receive the residence permit.`,
        `Validity: the employment and guest worker permits are issued for up to two years and can be extended by one year, to at most three years from the first issue. After that, the authority's answers page says a new application for employment can be made up to 40 days before expiry.`,
        `Family: the employment and guest worker permits do not allow family reunification, except for a child born in Hungary. They also do not lead to a national residence card.`,
        `Changing employer: you must file a new application for the new employer.`,
        `Changing address: report a new address within three days through Enter Hungary.`,
        `Lost passport: report it immediately.`,
        `If the job ends: the employer must see that a worker on an employment or guest worker permit leaves Hungary no later than six days after the employment ends, and can be fined HUF 5,000,000 if not.`,
        `Employer reporting: the employer notifies the authority within five days when work starts, does not start or ends, and can be fined up to HUF 1,000,000 per employee for failing to do so.`,
      ],
      note: `Read the six-day rule carefully before you accept an offer. It means your stay depends on the job from the first day.`,
    },
    {
      h: `What can I do if the application is refused?`,
      p: `You can appeal within eight days of receiving the decision, at the mission where you applied. The fee for an appeal filed at a consulate is EUR 160. The Embassy of Hungary in Abu Dhabi accepts appeals from Monday to Thursday between 9 am and 12 pm and on Friday between 9 and 11 am, without a booking. The authority states that an appeal is dismissed without review if it is late, if it has no grounds, or if it rests on facts the applicant already knew before the decision. Eight days is short, so bring the refusal to us on the day you receive it. We read it with you and say honestly whether an appeal has something to stand on.`,
    },
    {
      h: `Which UAE paperwork should I prepare before I leave?`,
      list: [
        `Keep your UAE residence valid until the type D visa is in your passport. The embassy accepts applications in the UAE only from citizens and residents.`,
        `Certificates: degrees and qualification certificates may need attestation for use abroad, and an official translation if they are not in English. Our <a href="/documents-clearing-services/">documents clearing</a> team arranges both.`,
        `Police clearance certificate: it is not on the authority's general document list, but an employer may ask for one. According to u.ae, you apply through the Ministry of Interior website or the MOI UAE app, or in Dubai through the Dubai Police website or app, and the fee and time are shown on the service card.`,
        `Leaving your UAE job: when you are ready to travel, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes with Hungary work permit applications`,
      list: [
        `Paying for a "Hungary work visa" without asking which permit type it is.`,
        `Applying for the employment permit when the decree list does not cover the applicant.`,
        `Accepting a guest worker offer while the authority states that no countries are currently listed for that permit.`,
        `Sending an EU Blue Card or company transfer file to the visa centre, when the embassy takes those itself.`,
        `A passport with too little validity, which shortens the permit.`,
        `No proof of accommodation, or a booking that is not paid.`,
        `A degree without the required translation for a Hungarian Card or EU Blue Card.`,
        `Letting the three-month entry visa expire before travelling.`,
        `Missing the eight-day appeal deadline.`,
        `Resigning in the UAE before the decision.`,
      ],
    },
    {
      h: `Checklist before your appointment`,
      list: [
        `Permit type named in writing by the employer`,
        `Your eligibility for that permit type checked against the official conditions`,
        `Preliminary agreement or employment contract`,
        `Passport valid well beyond the planned stay`,
        `Photo to the VFS size, less than six months old`,
        `Proof of accommodation in Hungary`,
        `Proof of funds or of regular income`,
        `Health insurance`,
        `Qualification certificates, attested and translated where needed`,
        `Emirates ID and UAE residence visa copies`,
        `AED 476 and AED 172.80, or the current amounts shown by VFS`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For Hungary we tell you which permit type your offer fits, check the papers against the published rules, arrange attestation, translation and insurance, guide you through booking your own appointment and help you answer requests from the authority. We are not an employer or a sponsor in Hungary and we do not sell job offers. Every application is decided by the Hungarian authorities, so we do not promise a result or a date. We also assist with the <a href="/poland-work-permit/">Poland work permit</a>, the <a href="/romania-work-permit/">Romania work permit</a> and the <a href="/malta-work-permit/">Malta work permit</a>, and with a <a href="/schengen-visa/">Schengen visa</a> if you are only visiting.`,
    },
    {
      h: `Hungary work permit: frequently asked questions`,
      html: faq([
        [`Is there a separate work permit for Hungary?`, `No. Hungary uses a single application procedure: one residence permit that also gives the right to work for the employer named on it. You do not apply to a labour office yourself. The immigration authority consults the government office inside the same procedure.`],
        [`Who can get the Hungarian employment residence permit?`, `Hungarian law limits it to citizens of the countries in Annex 1 of Government Decree 450/2024. As of December 2026 the immigration authority lists Georgia, Armenia and the Philippines. Other applicants should look at the Hungarian Card, the EU Blue Card or a company transfer, which have their own conditions.`],
        [`How much does a Hungary work permit cost from the UAE?`, `The consular fee for the residence permit and its entry visa is EUR 110. The VFS page for the UAE shows AED 476 for the employment category plus a service charge of AED 172.80, as of December 2026. Translations, attestation and our service fee are separate.`],
        [`How long does a Hungary work permit take from Dubai?`, `The legal time limit is 21 days, with a decision within 60 or 70 days of filing depending on the permit. The Embassy of Hungary in Abu Dhabi says it usually takes two to four months in practice, and VFS gives a range of two weeks to six months.`],
        [`Where do I apply for a Hungary work permit in the UAE?`, `Most applications go through VFS Global in Abu Dhabi or Dubai, in person. EU Blue Card and intra-corporate transfer applications are filed at the Embassy of Hungary in Abu Dhabi, by email appointment. You must be a citizen or resident of the UAE to apply here.`],
        [`Can I bring my family on a Hungary work permit?`, `Not on the employment or guest worker permit. The immigration authority states that these permits do not allow family reunification, except for a child born in Hungary during the permit. Ask us to check the rules for your permit type before you plan a family move.`],
        [`Can I change employer in Hungary?`, `Only with a new application. The permit names one employer, so moving to another employer means applying again before you start the new job. For the employment permit, a change of position or workplace also needs an application.`],
        [`Do you provide jobs in Hungary?`, `No. We do not provide jobs or act as an employer or sponsor in Hungary. We check the offer you already have, tell you which permit it fits, and prepare your file. Never pay anyone for a job offer itself.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://oif.gov.hu/factsheets/residence-permit-for-the-purpose-of-employment`, `Hungarian immigration authority: Residence permit for employment`],
        [`https://oif.gov.hu/factsheets/residence-permit-for-guest-workers`, `Hungarian immigration authority: Residence permit for guest workers`],
        [`https://oif.gov.hu/factsheets/residence-permit-for-hungarian-card`, `Hungarian immigration authority: Hungarian Card`],
        [`https://oif.gov.hu/factsheets/single-application-procedure`, `Hungarian immigration authority: Single application procedure`],
        [`https://oif.gov.hu/factsheets/procedural-fees`, `Hungarian immigration authority: Procedural fees`],
        [`https://oif.gov.hu/en/frequently-asked-question`, `Hungarian immigration authority: Frequently asked questions`],
        [`https://abudhabi.mfa.gov.hu/en/visa-information`, `Embassy of Hungary in Abu Dhabi: Visa information`],
        [`https://www.vfsglobal.com/one-pager/hungary/uae/english/index.html`, `VFS Global: Hungary visa in the UAE`],
        [`https://u.ae/en/information-and-services/justice-safety-and-the-law/Services-and-resources/justice-eservices-and-updates`, `UAE Government portal: Police clearance certificate`],
      ]),
    },
  ],
};

export default page;
