// Croatia work permit service page (long service page, 2,500+ words). The slug "crotia-work-permit" is misspelt on purpose
// (it already ranks); the text spells Croatia correctly. Written 24 Dec 2026 from official pages opened that day:
//   Croatian Ministry of the Interior (MUP, mup.gov.hr): "Work of third-country nationals" (single permit, fees, employer fines);
//     "Radne dozvole" (routes, HZZ platform, 90 days after the test notice, renewal 30 days before expiry, change of employer
//     after 6 months, additional work); "Temporary stay of third-country nationals" (conditions, address within three days,
//     absence limits); "Biometric residence permit" (photo 30x35 mm, fees, collection); "Do you need a visa?" (updated
//     15 Oct 2025); "Uputa za elektroničko podnošenje zahtjeva za dozvole za boravak i rad" (instruction for employers,
//     November 2026: worker documents, Form 18a, PDF by e-mail); "Tablica o legalizaciji" (legalisation of the criminal record
//     certificate by country; no row for the UAE or Pakistan); news of 20 Apr 2026 on the ordinance on the stay of
//     third-country nationals (accommodation: 30% of net salary, 14 m2 + 6 m2, Form 17a).
//   Croatian Employment Service (HZZ, hzz.hr): "Dozvole za boravak i rad za državljane trećih zemalja i test tržišta rada",
//     "Novi sustav zapošljavanja stranaca" (Article 97 and 99 conditions, Aliens Act NN 133/20 ... 55/26) and
//     "Savjeti za predaju zahtjeva" (contract rules, job loss: 5 days, 3 or 6 months).
//   Invest Croatia (Government of Croatia, investcroatia.gov.hr): "Work permits and visas" and "Residence and work permit"
//     (decision within up to 90 days, validity up to three years, HZZ notice within 15 days, A1.1 exam from 4 June 2027).
//   gov.hr "Work of foreign nationals" (EU Blue Card: 1.5 average gross annual salaries; health insurance proof).
//   Croatian Ministry of Foreign and European Affairs (mvep.gov.hr): "Applying for long-stay visa (D) and supporting documents"
//     (EUR 93, three months before/after, up to 30 days of stay, documents) and "Appeal against refusal, annulment or
//     revocation of visa" (15 days, EUR 130, 60 days).
//   VFS Global "Croatia visa information - UAE" and its "Checklist for a long-term visa (visa D)" (walk-in for visa D, rule of
//     15 March 2025, UAE residence valid one month after submission, AED fees).
//   Narodne novine 55/2026 (27 May 2026): amendments to the Aliens Act. Read in full text: articles 18 (90 + 30 days), 19 (exam,
//     employer pays, exemptions), 22 (employer alone reports the end of the contract), 26, 29 and 32 (change of employer). Article 51
//     (address: 3 to 15 days) came only as an extract; the same change is in the government's announcement of 5 Feb 2026 on
//     vlada.gov.hr. MUP's English page still says three days, so the page gives both.
//   Narodne novine 124/2026: decree on the minimum wage for 2027 (EUR 1,130 gross a month).
//   u.ae "Justice eServices and updates" (police clearance certificate; updated 1 Oct 2026).
// Not stated because no official page opened today gives it: the address and opening hours of the visa centre in Dubai, the
//   age limit of the criminal record certificate, the fee and provider of the Croatian language exam, the 2026 minimum wage,
//   a promissory note or penalty for employers, and how the UAE police clearance must be legalised for Croatia.
// The EU Immigration Portal page and the MVEP visa overview could not be opened today and are not used.
// The blog guide of 20 Dec 2026 was updated on 24 Dec 2026 to the same HZZ figures (20% / 10% share of local workers,
//   account inflow over 12 months, decision within up to 90 days), so the two pages agree.
// The step-by-step country guide is the blog post /2026/12/20/croatia-work-permit-from-dubai-requirements-fees-processing-time/ ;
//   this page is the service page and must not repeat it. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-24',
  lead: `A Croatia work permit is one document, the stay and work permit, and it is issued by the Croatian police after an employer in Croatia applies for you. Efficient Group of Companies helps UAE residents with their own part: we check the contract against the published rules, prepare the papers the employer needs from you and build your long-stay (D) visa file for the Croatia Visa Application Centre in Dubai. As of December 2026 the permit fee is EUR 74.32 and the visa fee is EUR 93, and the Croatian authorities make every decision.`,
  sections: [
    {
      h: `Croatia work permit from Dubai: the short answer`,
      p: `The key facts and their official sources, as of December 2026:`,
      list: [
        `What it is: the stay and work permit. The Croatian Ministry of the Interior (MUP) calls it a single permit, for residence and work together.`,
        `Who applies: the employer. For most jobs the employer applies online through the platform of the Croatian Employment Service (HZZ), and the police administration decides.`,
        `Before the application: for a new hire, HZZ first runs a labour market test, unless the job is on its list of shortage occupations.`,
        `Decision time: up to 90 days from a complete application, according to Invest Croatia, the Croatian government's investment guide.`,
        `How long it lasts: up to three years, or up to two years for permits issued without the test and the HZZ opinion.`,
        `Government fees: EUR 74.32 for the permit, EUR 31.85 for the residence card and EUR 9.29 to issue it, according to MUP.`,
        `Visa: a long-stay (D) visa, EUR 93, applied for in person. VFS Global's page for the UAE says visa D applicants can walk in without an appointment.`,
        `Our part: document checking, a visa file prepared against the official checklist, translation, attestation and your UAE paperwork. We do not sell job offers.`,
      ],
    },
    {
      h: `Who is our Croatia work permit service for?`,
      list: [
        `UAE residents who have a signed contract, or an offer, from an employer in Croatia and want it checked before they resign or pay anyone.`,
        `Applicants whose employer has asked for "your documents" and who want them prepared the way the Croatian police ask for them.`,
        `People whose permit is already approved and who want the visa D file ready before they go to the visa centre in Dubai.`,
        `Workers who were asked for a large payment for "the Croatia work permit" and want to compare it with the official fees.`,
        `Workers leaving the UAE for Croatia who need a police clearance certificate, attested certificates and a clean exit from their UAE job.`,
      ],
      note: `This service is for the worker. We are a private consultancy in Dubai. We are not a Croatian employer, not a recruiter for jobs overseas and not a government office. Without a real employer in Croatia there is no permit application, so we cannot start one for you, and neither can any other company in the UAE.`,
    },
    {
      h: `Who does what in a Croatia work permit application?`,
      p: `Croatia gives each party a fixed role. Knowing the roles is the simplest way to see whether an offer is real.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Who</th><th>What they do</th></tr></thead><tbody>
<tr><td>Employer in Croatia</td><td>Asks HZZ for the labour market test, signs the employment contract with you, applies for the permit online and proves that the company meets the legal conditions.</td></tr>
<tr><td>Croatian Employment Service (HZZ)</td><td>Runs the labour market test and gives the police its opinion on the employer and the job.</td></tr>
<tr><td>Police administration or police station (MUP)</td><td>Decides the stay and work permit and later issues your biometric residence card.</td></tr>
<tr><td>Croatian consulate, through the visa centre in Dubai</td><td>Receives and decides your long-stay (D) visa application.</td></tr>
<tr><td>You</td><td>Sign the contract, give the employer your documents, apply for the visa in person and register your address in Croatia.</td></tr>
<tr><td>Efficient Group of Companies</td><td>Checks your papers against the official rules, prepares your documents and visa file, and handles translation, attestation and UAE paperwork.</td></tr>
</tbody></table></div>`,
      note: `If someone in the UAE says they will "apply for your Croatia work permit" themselves, ask which company in Croatia is the employer and who will submit on the HZZ platform. A clear answer is a good sign.`,
    },
    {
      h: `Which Croatia work route is your employer using?`,
      p: `The first thing we do is identify the route, because the steps before the application change with it. MUP and HZZ describe these routes for workers from outside the EU:`,
      list: [
        `Standard route, with a labour market test: for a new hire in a job that is not on the shortage list. HZZ checks whether suitable unemployed people are registered in Croatia. Invest Croatia says HZZ must answer within 15 days of the request, and the employer can then apply within 90 days of the notice.`,
        `Shortage occupation: no labour market test, but the HZZ opinion is still needed. The list is decided by the HZZ Governing Board and published on the HZZ website.`,
        `Without test and without opinion: for the groups in Article 110 of the Aliens Act, such as key personnel in companies, EU Blue Card holders and intra-company transferees. MUP says these applications go to the police in person or by e-mail.`,
        `Seasonal work in agriculture, forestry, hospitality and tourism: up to 90 days a year, or up to nine months a year through the HZZ platform, according to MUP.`,
        `EU Blue Card: for highly qualified work. The Croatian government portal gov.hr asks for a contract of at least one year, proof of higher education and a salary of at least 1.5 times the average gross annual salary.`,
      ],
      note: `The employer chooses the route, because the employer applies. What matters for you is that the job title in your contract is the same one the employer used for the labour market test or the shortage list. HZZ says the title, occupation and job description must match across all three.`,
    },
    {
      h: `How do we check that the employer and the contract are in order?`,
      p: `We cannot confirm a Croatian company with the Croatian authorities for you. What we can do is compare your papers with what HZZ publishes. Under Article 99 of the Aliens Act, as HZZ sets it out, an employer only receives a positive opinion if it:`,
      list: [
        `Actively carries out a registered business in Croatia that is connected to the job.`,
        `Has paid its taxes and contributions and filed its tax reports.`,
        `Has, for the last year, continuously employed at least one worker from Croatia, the EU, the EEA or Switzerland on a full-time, open-ended contract.`,
        `Had money coming into its business account in the last 12 months of at least EUR 100,000 for a company, or EUR 40,000 for a self-employed person.`,
        `Did not have its account blocked for more than 30 days in a row in the last six months.`,
        `Employs full-time workers from Croatia, the EU, the EEA or Switzerland equal to at least 20% of its workers from other countries, or at least 10% where the job is a shortage occupation.`,
        `Has no final conviction for offences against workers or social insurance, and is not on the list of employers found with undeclared work.`,
      ],
      note: `These conditions are why a real employer can answer simple questions: the company's full legal name, what it does, and how many people it employs. MUP also lists fines of EUR 6,630 to EUR 13,270 for each worker when a company employs someone without a permit, so a serious employer wants your file to be correct.`,
    },
    {
      h: `What must a Croatian employment contract say?`,
      p: `HZZ's advice to employers gives clear rules for the contract, and we read yours against them:`,
      list: [
        `It must be an employment contract signed by both sides. HZZ states that a pre-contract or a letter of intent cannot be accepted.`,
        `It must show an expected start date, with a clause that the real start depends on the permit, the visa or the registration of your stay.`,
        `The salary must not be lower than the pay of workers in Croatia in the same or a similar occupation (Article 97 of the Aliens Act, as quoted by HZZ).`,
        `It must not contain terms that put you in a worse position than other workers.`,
        `For a regulated profession, a decision recognising your foreign professional qualification is needed.`,
      ],
      note: `As a floor for any full-time job, the Croatian government has set the minimum wage for 1 January to 31 December 2027 at EUR 1,130 gross a month (Official Gazette 124/2026). If your contract shows less for full-time work that starts in 2027, ask the employer to explain it in writing.`,
    },
    {
      h: `Which documents does the employer need from you?`,
      p: `MUP's instruction for employers, dated November 2026, covers applications that are sent to the police by e-mail and lists the copies that go with them. HZZ's pages and MUP's general conditions for a temporary stay ask for the same kinds of proof on the online route. From the worker the instruction asks for:`,
      list: [
        `A valid passport. It must be valid at least three months longer than the planned employment contract.`,
        `The employment contract.`,
        `Proof of your educational qualification. HZZ adds that the proof must match the education, experience and other conditions set in the labour market test.`,
        `Proof that you have no final criminal conviction in your home country, or in the country where you lived for more than one year immediately before arriving in Croatia. This is needed for a first application only.`,
        `Form 18a, a certificate of health and vaccination status, for workers who need a visa and are applying for their first stay. MUP says it is completed and certified by a doctor in the home country and must not be older than 90 days when the application is submitted.`,
      ],
      note: `Two practical points. First, the instruction says documents sent by e-mail must be in PDF format and that the police may ask for the originals at any time, so keep every original safe. Second, HZZ's advice page says documents may need a translation into Croatian, depending on the language of the original, so ask the employer which of yours do. We prepare your side of this list and check that your name, passport number and job title are the same on every page.`,
    },
    {
      h: `How do I get the police clearance certificate for Croatia in the UAE?`,
      p: `If you have lived in the UAE for more than a year, the rule above points to a UAE certificate. According to the UAE Government portal u.ae (updated 1 October 2026), a police clearance certificate, also called a good conduct certificate, is available to people living in the UAE:`,
      list: [
        `Where to apply: the Ministry of Interior website or the MOI UAE app, an MOI service centre, or in Dubai the Dubai Police website or app.`,
        `What u.ae lists for applicants in the UAE: a valid Emirates ID, a letter stating that the applicant has no pending criminal convictions, a recent passport-size photograph and a passport copy.`,
        `Language: the certificate can be issued in Arabic and English.`,
        `Fee and time: u.ae gives no amount. It says both are shown on the service card, and that the fee differs with the language of the certificate and where the applicant lives.`,
      ],
      note: `Legalisation is the part to check early. MUP publishes a table that shows, country by country, how a criminal record certificate must be legalised for use in Croatia. As of December 2026 it lists an apostille for certificates from India and the Philippines and full legalisation for Bangladesh, Nepal and Egypt, but it has no row for the UAE or Pakistan. So ask the employer to confirm with the police administration how your UAE certificate should be legalised before you pay for attestation. Our <a href="/documents-clearing-services/">documents clearing</a> team then arranges the attestation and translation that the police ask for.`,
    },
    {
      h: `How does the process work with us, step by step?`,
      list: [
        `Step 1: first conversation. You tell us where you are: offer only, contract signed, application submitted or permit approved.`,
        `Step 2: we read your contract and tell you what matches the published rules and what does not.`,
        `Step 3: you receive a written list of documents for your route and a quotation that separates official fees from our service fee.`,
        `Step 4: we prepare your documents for the employer: passport copy, certificates, police clearance, translations and the health form.`,
        `Step 5: the employer applies in Croatia. The decision is made by the police administration, and the employer sends you a copy of the approved permit.`,
        `Step 6: we prepare the visa D file: the online form, insurance, flight booking, photos and copies, in the order of the checklist.`,
        `Step 7: you go to the Croatia Visa Application Centre in Dubai in person, hand in the file and pay the fees there.`,
        `Step 8: when the visa is issued, we help with your UAE paperwork if you ask us to.`,
      ],
      note: `We do not promise a decision, a date or a job. The permit belongs to the Croatian police and the visa to the Croatian consulate.`,
    },
    {
      h: `How do UAE residents apply for the Croatia D visa?`,
      p: `The approved permit is not a visa. According to the Croatian Ministry of Foreign and European Affairs (MVEP), a worker who needs a visa to enter Croatia applies for a long-stay (D) visa, in person, before travelling. The ministry and the visa centre checklist for the UAE ask for:`,
      list: [
        `The visa D application form, completed and signed. The visa centre says it is filled in online, in English, on the ministry's portal.`,
        `A passport issued within the last 10 years with at least two blank pages. The checklist asks for validity at least three months longer than the permit, and a signed copy of the first page.`,
        `Two colour photos, 35 x 45 mm, not older than six months, with a white background. The checklist says digitally altered photos are not accepted.`,
        `Evidence of the issued stay and work permit.`,
        `A flight booking or ticket. A reservation copy is accepted.`,
        `Travel medical insurance valid for the whole Schengen area for at least one month from your travel date, with cover of at least EUR 30,000, including repatriation. The checklist says insurance linked to a credit card is not accepted.`,
        `A copy of your Emirates ID (both sides) and your UAE residence visa, valid for at least one month after the day you submit.`,
        `Your fingerprints, taken when you submit.`,
      ],
      note: `Timing matters. MVEP states that the visa application is accepted no earlier than three months before, and no later than three months after, the date the permit starts. VFS Global says this has applied in the UAE since 15 March 2025. The visa allows a stay of up to 30 days, and MVEP says you must report to the police within 30 days from the start of its validity. Whether you need the D visa at all depends on your passport: VFS states that holders of UAE passports do not need a visa for Croatia, although they still need the permit to work.`,
    },
    {
      h: `How much does a Croatia work permit cost?`,
      p: `The cost has three parts: Croatian government fees, visa centre fees in Dubai and the cost of preparing your file. As of December 2026:`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Item</th><th>Amount</th><th>Source</th></tr></thead><tbody>
<tr><td>Stay and work permit</td><td>EUR 74.32</td><td>MUP</td></tr>
<tr><td>Biometric residence card</td><td>EUR 31.85, or EUR 59.73 for the accelerated procedure</td><td>MUP</td></tr>
<tr><td>Issue of the residence card</td><td>EUR 9.29</td><td>MUP</td></tr>
<tr><td>Long-stay (D) visa fee</td><td>EUR 93, charged in Dubai as AED 403.28</td><td>MVEP and VFS Global</td></tr>
<tr><td>Visa centre service fee</td><td>AED 150.25</td><td>VFS Global</td></tr>
<tr><td>Two-way courier between the visa centre and the mission</td><td>AED 122</td><td>VFS Global</td></tr>
<tr><td>UAE police clearance certificate</td><td>Not published on u.ae; shown on the service card when you apply</td><td>u.ae</td></tr>
<tr><td>Translation, attestation, insurance and flights</td><td>Set by the provider; we confirm each amount before we start</td><td></td></tr>
<tr><td>Our service fee</td><td>Quoted in writing before you pay, separate from every official fee</td><td></td></tr>
</tbody></table></div>`,
      note: `MUP says the permit and the card are paid in Croatia with a payment slip from the police. VFS states that its dirham amounts follow the exchange rate and can change without notice, and that the fees are not refunded, so check the file before you pay, not after. Notice how small the official fees are. If you are asked for thousands of dirhams for "the permit", ask for a written breakdown of what each amount pays for.`,
    },
    {
      h: `How long does a Croatia work permit take from the UAE?`,
      list: [
        `Labour market test: HZZ must notify the employer within 15 days of the request, according to Invest Croatia. It does not apply to shortage occupations.`,
        `Application window: the employer can apply within 90 days of the HZZ notice.`,
        `Permit decision: up to 90 days from a complete application. The 2026 amendments to the Aliens Act let the police add 30 days in exceptional and justified cases.`,
        `Visa: VFS gives an average of 15 working days at the mission and an expected 4 to 8 weeks in all. It says the time can reach 60 days when documents are missing or for other justified reasons.`,
        `Busy periods: VFS warns that Eid, July and August, UAE national holidays, Christmas and New Year can add time.`,
      ],
      note: `Nobody can shorten these stages for a fee. Plan your resignation and your flight around the visa in your passport, not around a date somebody told you.`,
    },
    {
      h: `What happens after you land in Croatia?`,
      list: [
        `Register your address with the police. The Croatian government announced in 2026 that the deadline for people with a temporary stay goes from three days to 15 days. MUP's English page still shows three days, so doing it in the first three days is the safe choice.`,
        `Report for your residence card. MVEP says a visa D holder must contact the police within 30 days from the start of the visa to register and obtain the biometric residence permit. MUP asks for a photo of 30 x 35 mm and your passport, and the card is collected in person.`,
        `Work only in the job and for the employer named on the permit. HZZ and MUP both state this.`,
        `Watch your time abroad. MUP says a stay of up to one year can be withdrawn after more than 30 days outside Croatia in one trip, or more than 90 days in total.`,
        `Renew in time. MUP says the renewal application must be filed at least 30 days before the permit expires.`,
        `Learn basic Croatian. From 4 June 2027, Invest Croatia says workers must pass an exam at A1.1 level after one year of residence to renew the permit. The law says the employer pays for the exam, and that seasonal workers and speakers of a South Slavic language are exempt.`,
      ],
      note: `If your employer provides your housing, the Ministry of the Interior's announcement of the ordinance on the stay of third-country nationals (April 2026) says the rent may not be more than 30% of your net salary and may not be deducted from your pay automatically. It also sets a minimum of 14 square metres for the first worker and 6 square metres for each further worker. We do not handle applications inside Croatia. We explain these points so that you arrive knowing what to ask for.`,
    },
    {
      h: `Can I change employer in Croatia, and what if the job ends?`,
      list: [
        `Changing employer: Invest Croatia says a worker can change employer after six months with the first employer without a new stay and work permit. MUP adds that the new employer still goes through HZZ, with a labour market test for a job that is not a shortage occupation and a positive opinion. The 2026 law allows an earlier change in some cases, for example when wages were not paid on time.`,
        `Changing occupation with the same employer: allowed, subject to a labour market test.`,
        `A second job with another employer: MUP says this also needs a positive HZZ opinion.`,
        `If the job ends: HZZ says you must register with it within 5 days of the end of the contract. You may then stay unemployed for up to three months if your permit is for less than two years, or up to six months if it is for longer.`,
        `Telling the police: under the 2026 law this is the employer's duty, not yours.`,
        `If you miss the 5 days: HZZ informs the police, who can start withdrawing the permit.`,
      ],
    },
    {
      h: `What if the visa is refused?`,
      p: `MVEP publishes the appeal rules. An appeal against a refused visa is filed within 15 days of receiving the decision, through the Croatian embassy or consulate. It must be written in Croatian, or come with an official translation, and it must explain why the refusal is unfounded. The fee is EUR 130, as of December 2026. The ministry's Division for Visas decides within 60 days, and after that a case can be brought to the Administrative Court within 30 days. If your visa is refused, we read the decision with you and tell you plainly whether an appeal has something new to say. We do not file appeals in Croatia.`,
    },
    {
      h: `Which UAE paperwork should I sort out before I leave?`,
      list: [
        `Keep your UAE residence valid. The visa checklist asks for a UAE residence visa valid for at least one month after you submit, and the visa itself can take up to 60 days, so cancelling early can leave you with nowhere to apply from.`,
        `Order the police clearance certificate early, because legalisation takes longer than the certificate.`,
        `Have your education and experience certificates attested and translated where the employer asks for it.`,
        `Close your UAE job properly. When the visa is issued, our <a href="/uae-immigration-services/">UAE immigration services</a> team can handle the cancellation of your UAE residence visa with your sponsor.`,
      ],
    },
    {
      h: `Common mistakes that delay or sink a Croatia work permit`,
      list: [
        `Paying for a "file opening" or a "permit" before checking who the employer is.`,
        `Accepting a letter of intent or a pre-contract. HZZ accepts only an employment contract signed by both sides.`,
        `A job title in the contract that differs from the labour market test or the permit application.`,
        `A passport that does not outlast the contract by at least three months.`,
        `A police clearance certificate that is not legalised in the way the police administration asks.`,
        `A health form that is more than 90 days old on the day the employer applies.`,
        `Applying for the visa more than three months after the permit's start date.`,
        `Using credit-card travel insurance for the visa.`,
        `A UAE residence visa with less than one month left on the day you submit.`,
        `Resigning, or cancelling the UAE residence visa, before the Croatian visa is issued.`,
        `Starting a second job, or moving to another employer, without the HZZ step.`,
      ],
    },
    {
      h: `Checklist before you go to the visa centre`,
      list: [
        `A copy of the approved stay and work permit, with the visa window (three months before or after its start date) still open`,
        `Visa D form, completed online, printed and signed`,
        `Passport issued in the last 10 years, two blank pages, valid three months beyond the permit, and a signed copy of the first page`,
        `Two recent photos, 35 x 45 mm, white background`,
        `Flight booking`,
        `Travel medical insurance: EUR 30,000, Schengen-wide, with repatriation, not from a credit card`,
        `Emirates ID copy (both sides) and UAE residence visa with at least one month left`,
        `The visa fee, the service fee and the courier fee`,
        `Your original documents, because the consulate can ask for more`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply in the UAE, and we also handle work permits, visas, business setup and PRO services. For a Croatia work permit we check your contract against the published rules, prepare your documents for the employer, build your visa D file and arrange translation and attestation. We are not an employer or a sponsor in Croatia and we do not sell job offers. Every permit and visa is decided by the Croatian authorities, so we do not promise a result or a date. For the country's rules step by step, read our <a href="/2026/12/20/croatia-work-permit-from-dubai-requirements-fees-processing-time/">Croatia work permit guide</a>. We also assist with the <a href="/poland-work-permit/">Poland work permit</a> and the <a href="/malta-work-permit/">Malta work permit</a>, and with a <a href="/croatia-visa/">Croatia visa</a> if you are only visiting.`,
    },
    {
      h: `Croatia work permit: frequently asked questions`,
      html: faq([
        [`Can you get me a Croatia work permit without a job offer?`, `No. A Croatia stay and work permit is applied for by an employer in Croatia, and HZZ accepts only a signed employment contract. We are not an employer or a recruiter for jobs abroad. We help once you have a real employer: we check the contract and prepare your documents and visa file.`],
        [`Can I apply for the Croatia work permit myself from Dubai?`, `No, not on the usual route. The employer asks HZZ for the labour market test and applies online, and the Croatian police decide. Your own steps are the documents, the long-stay (D) visa application in person in Dubai, and registration with the police after you arrive in Croatia.`],
        [`How much does a Croatia work permit cost in 2026?`, `The permit costs EUR 74.32, the residence card EUR 31.85 and its issue EUR 9.29, as of December 2026, according to the Croatian Ministry of the Interior. The D visa costs EUR 93 (AED 403.28 in Dubai), plus a visa centre service fee of AED 150.25 and AED 122 for the courier.`],
        [`How long does a Croatia work permit take from the UAE?`, `The permit decision can take up to 90 days from a complete application, or 120 in exceptional cases, after a labour market test of up to 15 days where one is needed. VFS then gives an expected 4 to 8 weeks for the visa, and up to 60 days in some cases. Nobody can promise a total.`],
        [`Do I need an appointment for the Croatia D visa in Dubai?`, `No. VFS Global's page for the UAE says applicants for a long-stay (D) visa do not need a prior online appointment and can attend the centre as walk-ins. Short-stay visas do need an appointment. You must apply in person, because fingerprints are taken when you submit.`],
        [`Which police clearance do I need for a Croatia work permit?`, `You need proof of no final conviction from your home country or from the country where you lived for more than one year just before going to Croatia. For most UAE residents that means a UAE certificate. Ask the employer how the Croatian police want it legalised.`],
        [`Should I cancel my UAE visa before I apply for the Croatia visa?`, `No. The visa centre checklist asks for a UAE residence visa valid for at least one month after you submit, and the decision can take up to 60 days. Keep your UAE residence and your job until the Croatian visa is in your passport.`],
        [`What does your Croatia work permit service include?`, `Our service includes a check of your contract against the published rules, a document list for your route, preparation of your papers for the employer, the visa D file, translation and attestation, and help with your UAE paperwork. Official fees are shown separately from our fee.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, opened on 24 December 2026. Rules and fees change, so check them again before you apply. The 2026 changes are in the <a href="https://narodne-novine.nn.hr/clanci/sluzbeni/2026_05_55_692.html" target="_blank" rel="noopener">amendments to the Aliens Act, Official Gazette 55/2026</a> (in Croatian).`,
      html: sources([
        [`https://mup.gov.hr/aliens-281621/stay-and-work/work-of-third-country-nationals/281663`, `Croatian Ministry of the Interior: Work of third-country nationals (fees and fines)`],
        [`https://mup.gov.hr/radne-dozvole/286764`, `Croatian Ministry of the Interior: Stay and work permits (in Croatian)`],
        [`https://www.hzz.hr/usluge/radne-dozvole-za-zaposljavanje-stranaca-i-test-trzista-rada/novi-sustav-zaposljavanja-stranaca/`, `Croatian Employment Service (HZZ): Employing foreign workers and the labour market test (in Croatian)`],
        [`https://investcroatia.gov.hr/en/stay-and-work-permit/`, `Invest Croatia: Residence and work permit`],
        [`https://mvep.gov.hr/services-for-citizens/consular-information-22802/visas-22807/issuance-procedure/applying-for-long-stay-visa-d-and-supporting-documents/259933`, `Croatian Ministry of Foreign and European Affairs: Applying for a long-stay visa (D)`],
        [`https://mvep.gov.hr/services-for-citizens/consular-information-22802/visas-22807/appeal-against-refusal-annulment-or-revocation-of-visa/22817`, `Croatian Ministry of Foreign and European Affairs: Appeal against a refused visa`],
        [`https://www.vfsglobal.com/one-pager/croatia/uae/english/`, `VFS Global: Croatia visa information for the UAE`],
        [`https://narodne-novine.nn.hr/clanci/sluzbeni/2026_10_124_1481.html`, `Official Gazette of Croatia: Decree on the minimum wage for 2027 (in Croatian)`],
        [`https://u.ae/en/information-and-services/justice-safety-and-the-law/Services-and-resources/justice-eservices-and-updates`, `UAE Government portal: Police clearance certificate`],
      ]),
    },
  ],
};

export default page;
