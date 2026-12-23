// Poland work permit service page (long service page, 2,500+ words). Written 22 Dec 2026 from official pages opened that day:
//   Embassy of Poland in Abu Dhabi (gov.pl/web/uae): "D-Type national visa", "Important changes in applying for D-type visa
//     for employment purpose", "How to make an appointment in the consulate", "Visas - general information", "Embassy".
//   Polish Office for Foreigners, MOS portal (mos.cudzoziemcy.gov.pl): "Work permit" and the question-and-answer database
//     "Permits - residence and work".
//   Ministry of Family, Labour and Social Policy (gov.pl/web/family, 13 May 2025): labour market laws in force from 1 June 2025;
//     and gov.pl/web/rodzina "Minimum wage" (PLN 4,806 from 1 Jan 2026; PLN 4,950 from 1 Jan 2027).
//   Poznan Voivodeship Office (migrant.poznan.uw.gov.pl): "Legal alert - as of 1 December 2025" (new fees, electronic applications).
//   Zielona Linia (zielonalinia.gov.pl, 12 Oct 2026): minimum wage and hourly rate in 2027.
//   u.ae "Justice eServices and updates" (police clearance certificate channels).
// Not stated because no official page opened today gives it: a fixed processing time for the work permit itself, the amount of
//   funds the embassy expects, and the UAE police certificate fee (u.ae refers to the service card of each police authority).
// The step-by-step country guide is the blog post /2026/12/16/poland-work-permit-from-dubai-requirements-processing-time/ ;
//   this page is the service page and must not repeat it. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-22',
  lead: `A Poland work permit is applied for by your employer in Poland, not by you, and with it you apply in person for a national (D) work visa at the Embassy of Poland in Abu Dhabi. Efficient Group of Companies helps UAE residents with the part they must do themselves: we check the permit and the job offer, prepare the visa file against the embassy's own list and explain the e-Konsulat registration. The visa fee is AED 861 as of December 2026, and the consul makes every decision.`,
  sections: [
    {
      h: `Poland work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `Who applies for the permit: the employer in Poland. According to the Polish Office for Foreigners, the application is submitted electronically through the praca.gov.pl portal, and the voivode (regional governor) of the employer's region decides.`,
        `Government fee for the permit: PLN 400 for work longer than three months, or PLN 200 for up to three months, in force since 1 December 2025.`,
        `Who applies for the visa: you do, in person, at the Embassy of Poland in Abu Dhabi. The embassy accepts applicants who are UAE residents with a valid Emirates ID.`,
        `Visa fee: AED 861, paid at the embassy in cash or by card. The embassy states that it is not returned, whatever the consul decides.`,
        `Decision time: the embassy states that a visa is issued or refused within 15 days of submission, or up to 30 days in justified cases.`,
        `Appointment: only through the e-Konsulat system. When there are more applicants than dates, an electronic draw gives the dates. The draw for work visas takes place every Monday.`,
        `Our part: document checking, insurance, translations, attestation and guidance. We do not sell job offers, and nobody can buy an appointment.`,
      ],
    },
    {
      h: `Who is our Poland work permit service for?`,
      list: [
        `UAE residents who already hold a Polish work permit and want their visa file checked before the embassy appointment.`,
        `People who have a job offer from Poland and want to know whether the offer and the paperwork look right before they resign or pay anyone.`,
        `Applicants who find the e-Konsulat registration confusing and want each field explained.`,
        `People whose visa was refused and who want to understand the refusal and the request for reconsideration.`,
        `Workers who are leaving the UAE for Poland and need their UAE paperwork closed properly.`,
      ],
      note: `This service is for the applicant. We are a private consultancy in Dubai, not a Polish employer, not a recruiter for jobs overseas and not a government office. If you do not have an employer in Poland yet, we cannot create a work permit for you, and no honest company can.`,
    },
    {
      h: `What can a consultant do for a Poland work visa, and what can nobody do?`,
      p: `It is better to be clear about this before any money changes hands. The Embassy of Poland in Abu Dhabi states on its website that it does not cooperate with any intermediaries and does not recommend using them, that commercial visa agencies are unable to secure visa appointments, and that using an intermediary does not lead to preferential treatment. It also states that the only fee it charges is the consular fee for submitting the application.`,
      list: [
        `What we can do: check documents, explain forms, arrange insurance, translation and attestation, prepare you for the appointment and handle your UAE paperwork.`,
        `What nobody can do: book or speed up an embassy appointment, influence the consul, or apply for the work permit without a real employer in Poland.`,
        `What you must do yourself: register on e-Konsulat with your own details, attend the appointment in person and collect your passport in person.`,
      ],
      note: `If someone offers a "confirmed appointment date" or a "fast track" at the embassy for a fee, compare that offer with the embassy's own words above.`,
    },
    {
      h: `Which Polish work document do you hold?`,
      p: `The embassy accepts three kinds of work document for a work visa, and the first thing we do is identify which one you have. The Polish Office for Foreigners describes them like this:`,
      list: [
        `Work permit from the voivode: the standard route. It covers work for a Polish employer under an employment contract, including through a temporary work agency. Separate permit types cover a person who sits on a company's management board and a worker sent to Poland by a foreign company.`,
        `Seasonal work permit: issued by the starost (county head) for seasonal work of up to nine months in a calendar year.`,
        `Declaration on entrusting work: a simplified document registered by the county labour office. Polish regulations open it to citizens of four countries only, so most applicants in the UAE need the full work permit.`,
      ],
      note: `A work permit can be issued for up to three years. It is limited to one year when the employer has been in business for less than a year, or when the working time is no more than half of full time or 20 hours a week. The visa is issued only to the person named in the permit, so the name, date of birth and passport number on it must match your passport exactly.`,
    },
    {
      h: `How do we check that the work permit and the job offer are in order?`,
      p: `We cannot confirm a Polish document with the Polish authorities for you, but we can compare what you were given with the published rules. These are the points we go through with you:`,
      list: [
        `Who applied: the permit must have been applied for by the employer, in the employer's own name. The foreign worker cannot apply.`,
        `Which office issued it: the voivode with jurisdiction over the employer's registered office. A permit from an office in another region is a reason to ask questions.`,
        `How it was applied for: since 1 June 2025, work permit applications and their attachments are submitted only electronically through praca.gov.pl.`,
        `The pay: according to the Office for Foreigners, pay must not be lower than that of comparable employees and must be at least the minimum wage. The Polish Ministry of Family, Labour and Social Policy gives the minimum wage as PLN 4,806 a month from 1 January 2026 and PLN 4,950 a month from 1 January 2027.`,
        `The period: the dates on the permit should cover the job you were offered, and the visa dates will follow them.`,
        `The fee you were asked for: the government fee for a standard permit is PLN 400. If you were asked to pay thousands for "the permit", ask for a written breakdown of what the money is for.`,
      ],
      note: `Working without a valid permit is costly for both sides. The Office for Foreigners states that an employer may be fined up to PLN 50,000, and that the worker may be fined PLN 1,000 to PLN 5,000 and may receive a return decision with a ban on re-entering Poland and the other Schengen states.`,
    },
    {
      h: `What changed in Poland's work permit rules in 2025?`,
      p: `Many websites still describe the old procedure. The current law is the Act of 20 March 2025 on the conditions for the admissibility of employing foreigners, in force since 1 June 2025. According to the Polish Ministry of Family, Labour and Social Policy and the voivodeship offices:`,
      list: [
        `The labour market test, where the employer had to show that no local worker was available, was replaced. The starost can now publish a list of occupations for which permits are not issued in that county, for example after large redundancies.`,
        `Applications are electronic only, through praca.gov.pl. Scans are accepted, and the office may ask for originals.`,
        `Fees rose on 1 December 2025: from PLN 100 to PLN 400 for a permit of more than three months, and from PLN 50 to PLN 200 for a shorter one. A permit for a worker posted by a foreign company now costs PLN 800.`,
        `Offices give priority to employers of significant importance to the economy, then to workers who continue with the same employer, then to shortage occupations.`,
      ],
      note: `If your employer or agent talks about a paper application or a "labour market test certificate" for a new application, the information is out of date.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: free first conversation. You tell us where you are in the process: job offer only, permit applied for, or permit issued.`,
        `Step 2: we look at your work document and job offer and tell you what matches the published rules and what does not.`,
        `Step 3: we give you a written list of the visa documents for your case and a quotation that separates official fees from our service fee.`,
        `Step 4: you register on e-Konsulat yourself. We sit with you, or guide you by message, so that every entry matches your passport and permit.`,
        `Step 5: we arrange what is missing: insurance from an insurer the embassy accepts, translations, attestation and copies.`,
        `Step 6: we check the complete file against the embassy's list before your appointment day.`,
        `Step 7: you attend the embassy in person, submit the file and pay the visa fee there.`,
        `Step 8: you collect your passport in person on the day the embassy tells you. If you ask us, we then help with your UAE paperwork before you travel.`,
      ],
      note: `We do not promise an appointment date, a decision or a decision time. Those belong to the e-Konsulat system and the consul.`,
    },
    {
      h: `Which documents does the embassy ask for?`,
      p: `The Embassy of Poland in Abu Dhabi lists these for a national (D) visa, as of December 2026:`,
      list: [
        `The visa form filled in on e-Konsulat, printed and signed.`,
        `One colour photo, 3.5 x 4.5 cm, white background, not older than six months, with the face taking up 70 to 80% of the photo.`,
        `A passport issued within the last ten years, valid for at least three months after the planned return date, with at least two blank pages, and a copy of the data page.`,
        `A copy of your UAE residence visa or Emirates ID, as proof that you live in the embassy's district.`,
        `Health insurance, or travel medical insurance, with cover of at least EUR 30,000 for the whole planned stay.`,
        `Proof of sufficient means of subsistence. The embassy does not publish a fixed amount.`,
        `Proof of accommodation in Poland, for example an official invitation or a booking.`,
        `An employment certificate from your current job, if you are employed.`,
        `The work document, original and copy: the voivode's work permit, a registered declaration on entrusting work, or a seasonal work permit.`,
      ],
      note: `The embassy names the insurers it accepts: AXA Insurance (Gulf), AIG, Orient Insurance, Alliance Insurance, Union Insurance (Tune Protect), ADNIC and MetLife. A policy from another company may not be accepted, so we arrange the policy from this list.`,
    },
    {
      h: `What goes wrong at the e-Konsulat registration?`,
      p: `Our step-by-step <a href="/2026/12/16/poland-work-permit-from-dubai-requirements-processing-time/">Poland work permit guide</a> explains the registration in full. In our service we concentrate on the points where applicants lose their place:`,
      list: [
        `Wrong service type: the embassy says to choose "National visa - employment". It warns that registering for a different purpose, or making substantial changes after registration, will cause the application to be rejected.`,
        `Details that do not match: the embassy requires the data in the form to be the same as the data in your documents.`,
        `Missed deadlines: you confirm the preliminary form by email within 48 hours. After a positive verification you have another 48 hours to complete the full application, or the registration is cancelled and the data removed.`,
        `Not understanding the draw: a registration that is not drawn stays in the following draws until it is drawn or until the work document expires. You do not need to pay anyone to "keep your place".`,
        `Arriving unprepared: the printed, signed form and all documents are submitted personally on the appointment day. The embassy does not accept applications by post, fax or email.`,
      ],
    },
    {
      h: `How much does a Poland work permit and visa cost?`,
      p: `The cost has three parts: Polish government fees, the embassy fee and the cost of preparing your file. As of December 2026:`,
      list: [
        `Work permit fee (Poland): PLN 400 for more than three months or PLN 200 for up to three months. It is paid when the employer submits the application.`,
        `Seasonal work permit fee (Poland): PLN 100.`,
        `National (D) visa fee (embassy): AED 861, in cash or by card in dirhams, not returned if the visa is refused.`,
        `Request for reconsideration after a refusal: the embassy lists a fee of AED 861.`,
        `Insurance: the price is set by the insurer and depends on your age and the length of cover.`,
        `Translation and attestation: charged per document. We confirm the amount before we start.`,
        `Temporary residence and work permit, if you apply for one later in Poland: PLN 440.`,
        `Our service fee: quoted in writing before you pay, and shown separately from every official fee.`,
      ],
      note: `We do not print a single "package price" because the official fees are fixed and public, while the rest depends on your documents. Be careful with any offer where the official fees cannot be seen separately.`,
    },
    {
      h: `How long does the Poland work visa take from the UAE?`,
      list: [
        `Work permit: none of the official pages we opened in December 2026 gives a fixed number of days for the voivode's decision. It depends on the office and on how complete the employer's application is.`,
        `Appointment: the date comes from the weekly draw, so it cannot be predicted.`,
        `Visa decision: within 15 days of submission, or up to 30 days in justified cases, according to the embassy.`,
        `When to apply: no earlier than six months before the planned trip and, as a rule, no later than 15 calendar days before it.`,
        `Collection: on the day the embassy tells you at your appointment. Decisions are handed out in the afternoon, and you collect in person.`,
      ],
      note: `Plan your resignation and your travel around these facts, not around a date somebody promised you. A sensible order is: permit issued, appointment received, visa in your passport, and only then notice at your UAE job.`,
    },
    {
      h: `What happens after the visa is issued, and after you arrive in Poland?`,
      list: [
        `Validity: the embassy states that a D-type visa is valid for a maximum of one year.`,
        `Travel: a D-type visa also allows a stay in other Schengen states for 90 days in any 180-day period.`,
        `At the border: the visa does not by itself give a right to enter. The Polish Border Guard makes the final decision.`,
        `Staying longer: for a stay of more than three months and up to three years, the Office for Foreigners describes a temporary residence and work permit. The worker applies through the MOS online portal after the employer completes its annex, the fee is PLN 440, and the stated time is 60 days from a complete application.`,
        `If the job ends: a foreigner who loses a job with the employer named in that permit must notify the voivode in writing within 15 days.`,
      ],
      note: `We do not handle applications inside Poland. We explain these steps so that you know what to ask your employer about before you travel.`,
    },
    {
      h: `What can I do if my Poland work visa is refused?`,
      p: `According to the embassy, you can file a request for reconsideration at the office that issued the decision, no later than 14 days after you receive it. It should contain only new information or documents. No appointment is needed: the embassy accepts these requests from Monday to Thursday between 10:00 and 10:30, and it lists a fee of AED 861. The consul may invite the applicant for an interview, but does not have to. We read the refusal with you, tell you honestly whether you have anything new to add, and help you prepare the request. If nothing has changed in your case, a new request rarely adds anything, and we will say so.`,
    },
    {
      h: `Which UAE paperwork should I sort out before I leave?`,
      list: [
        `Keep your UAE residence valid until the visa is in your passport. The embassy accepts applications only from UAE residents with a valid Emirates ID, so cancelling early can leave you unable to apply.`,
        `Police clearance certificate: it is not on the embassy's visa list as of December 2026, but a Polish employer may ask for one. According to u.ae, you apply through the Ministry of Interior website or the MOI UAE app, or in Dubai through the Dubai Police website or app, and the fee and time are shown on the service card.`,
        `Certificates and translations: documents in other languages may need a sworn translation into Polish for the Polish offices. Our <a href="/documents-clearing-services/">documents clearing</a> team arranges attestation and translation.`,
        `Leaving your UAE job: when you are ready to travel, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes that delay or sink a Poland work visa`,
      list: [
        `Paying for a "work permit" before checking who the employer is and which office issued the document.`,
        `A name or passport number on the permit that differs from the passport, often after a passport renewal.`,
        `Registering on e-Konsulat under the wrong visa purpose.`,
        `Missing one of the two 48-hour deadlines.`,
        `Insurance below EUR 30,000, for too short a period, or from an insurer the embassy does not list.`,
        `A passport that is older than ten years or has fewer than two blank pages.`,
        `Bringing a copy of the work permit without the original.`,
        `Resigning or cancelling the UAE residence visa before the Polish visa is issued.`,
        `Booking non-refundable flights before the decision.`,
      ],
    },
    {
      h: `Checklist before your embassy appointment`,
      list: [
        `Work document checked: your name, passport number, employer, job and dates`,
        `Pay on the offer at or above the Polish minimum wage`,
        `e-Konsulat form printed and signed`,
        `Photo 3.5 x 4.5 cm, less than six months old`,
        `Passport and a copy of its data page`,
        `Emirates ID and UAE residence visa copies`,
        `Insurance policy with at least EUR 30,000 cover from a listed insurer`,
        `Proof of funds and proof of accommodation in Poland`,
        `Employment certificate from your current employer`,
        `Original work document and a copy`,
        `AED 861 for the visa fee`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For a Poland work permit we check your documents, arrange insurance, attestation and translation, explain the e-Konsulat form and guide you through booking your own appointment. We are not an employer or a sponsor in Poland and we do not sell job offers. Every permit and visa is decided by the Polish authorities, so we do not promise a result or a date. We also assist with the <a href="/romania-work-permit/">Romania work permit</a> and the <a href="/hungary-work-permit/">Hungary work permit</a>, and with a <a href="/schengen-visa/">Schengen visa</a> if you are only visiting.`,
    },
    {
      h: `Poland work permit: frequently asked questions`,
      html: faq([
        [`Can you get me a Poland work permit without a job offer?`, `No. A Poland work permit is applied for by an employer in Poland, in the employer's own name, through the praca.gov.pl portal. We are not an employer or a recruiter for jobs abroad. We help once you have a real employer: we check the documents and prepare your visa file.`],
        [`Can you book my appointment at the Polish Embassy in Abu Dhabi?`, `No, and nobody can. The embassy states that it does not cooperate with intermediaries and that agencies are unable to secure appointments. You register on e-Konsulat yourself, and dates are given by an electronic draw every Monday. We guide you through the form so your details are correct.`],
        [`How much is the Poland work visa fee in the UAE?`, `AED 861 as of December 2026, according to the Embassy of Poland in Abu Dhabi. It is paid at the embassy in cash or by card and is not returned if the visa is refused. The work permit fee in Poland, PLN 400 for more than three months, is separate.`],
        [`Who pays the Poland work permit fee?`, `The fee is paid with the employer's application, because only the employer can apply. As of December 2026 it is PLN 400 for work of more than three months and PLN 200 for up to three months. Ask for a written breakdown if you are asked for much more.`],
        [`How long does the Poland work visa take from Dubai?`, `The embassy decides within 15 days of your application, or up to 30 days in justified cases. Before that you wait for the employer's work permit and for an appointment from the weekly draw. Neither of those has a fixed time, so nobody can promise a total.`],
        [`What is the minimum salary for a work permit in Poland?`, `Pay must be at least the Polish minimum wage and not lower than that of comparable employees. The Polish labour ministry gives the minimum wage as PLN 4,806 a month from 1 January 2026 and PLN 4,950 a month from 1 January 2027.`],
        [`Should I cancel my UAE visa before I apply?`, `No. The embassy accepts applications only from UAE residents with a valid Emirates ID. Keep your UAE residence and your job until the Polish visa is in your passport, and cancel only when you are ready to travel.`],
        [`What does your service include?`, `Our service includes a check of your work permit and job offer, a document list for your case, insurance from an insurer the embassy accepts, translation and attestation, guidance on the e-Konsulat form and a final check of your file. Official fees are shown separately from our fee.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.gov.pl/web/uae/d-type-national-visa`, `Embassy of Poland in Abu Dhabi: D-type national visa`],
        [`https://www.gov.pl/web/uae/important-changes-in-applying-for-d-type-visa-national-visa-for-work-purpose`, `Embassy of Poland in Abu Dhabi: applying for a work visa`],
        [`https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/work-permit/`, `Polish Office for Foreigners: Work permit`],
        [`https://www.mos.cudzoziemcy.gov.pl/en/question-and-answer-database/permits-residence-and-work/`, `Polish Office for Foreigners: Residence and work permit questions`],
        [`https://www.gov.pl/web/family/thats-a-given-labour-market-laws-will-come-into-effect-on-1-june-2025`, `Polish labour ministry: laws in force from 1 June 2025`],
        [`https://www.gov.pl/web/rodzina/minimum-wage`, `Polish labour ministry: Minimum wage`],
        [`https://migrant.poznan.uw.gov.pl/en/node/5024`, `Poznan Voivodeship Office: fees from 1 December 2025`],
        [`https://u.ae/en/information-and-services/justice-safety-and-the-law/Services-and-resources/justice-eservices-and-updates`, `UAE Government portal: Police clearance certificate`],
      ]),
    },
  ],
};

export default page;
