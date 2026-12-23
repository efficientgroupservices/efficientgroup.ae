// Canada work permit from Dubai (long service page, landing page for ads and organic search). Written 23 Dec 2026.
// Facts come from the brief prepared that day from these official pages (canada.ca, checked 23 Dec 2026) and from the
// earlier text of this page in src/lib/page-content-work-permits.ts (IRCC pages, checked December 2026):
//   IRCC "Work permit: eligibility (outside Canada)" and "Work permit: forms and documents (outside Canada)".
//   IRCC fee list (ircc.canada.ca): work permit CAD 155, biometrics CAD 85 (family maximum CAD 170),
//     open work permit holder CAD 100, employer compliance fee CAD 230.
//   ESDC "Program requirements for low-wage positions" (page dated 9 Dec 2026) and "... for high-wage positions":
//     LMIA fee CAD 1,000 per position, recruitment fees, transport, housing, health insurance, employment agreement.
//   IRCC "Choose an immigration or citizenship representative" (who may be paid for advice or representation).
// Company limits (owner, 23 Dec 2026): immigration advice and the application are the work of a licensed Canadian
//   representative we work with. Efficient Group itself is not licensed by Canada. Our Dubai team collects documents,
//   checks they are complete and arranges translation, attestation and police clearance. Do not write anything wider.
// Not stated on purpose: our service fee, a processing time, any success rate. Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-23',
  lead: `Efficient Group of Companies provides Canada work permit services from Dubai for UAE residents who have, or expect, a job offer from a Canadian employer. Canadian immigration advice and your application are handled by a licensed Canadian immigration representative we work with, and our Dubai team collects your documents and arranges translation, attestation and police clearance. We tell you who your representative is before you pay, so you can check them on the official public register.`,
  sections: [
    {
      h: `Canada work permit from Dubai: how our service works`,
      p: `A Canada work permit from Dubai needs two kinds of work. One is Canadian immigration work: advice on your case, the forms and the application itself. The other is local paperwork in the UAE: collecting papers, translating them and getting certificates.`,
      note: `You get a named, licensed representative for the immigration side, a local team for the document side, and government fees shown apart from our service fee.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Who</th><th>What they do</th></tr></thead><tbody>
<tr><td>Licensed Canadian representative</td><td>Gives the immigration advice, tells you which permit type fits your case, looks at your job offer and your eligibility, prepares the forms and represents you before Immigration, Refugees and Citizenship Canada (IRCC).</td></tr>
<tr><td>Our Dubai team</td><td>Collects your documents, checks that the set is complete against the representative's list, and arranges translation, attestation and police clearance. We also keep you updated in plain language.</td></tr>
<tr><td>You</td><td>Give true information, original documents and clear copies, sign the forms, pay the IRCC fees and attend the biometrics appointment.</td></tr>
<tr><td>Your Canadian employer</td><td>Makes the job offer, gets a Labour Market Impact Assessment (LMIA) or submits the offer of employment to IRCC, pays the employer fees and sends you the contract.</td></tr>
</tbody></table></div>
<p>Every application is decided by IRCC. Nobody can guarantee a permit, and we will never tell you otherwise.</p>`,
    },
    {
      h: `Who is this service for?`,
      list: [
        `UAE residents who already hold a written job offer from an employer in Canada and want the application prepared properly.`,
        `People who received an offer and are not sure it is real, and want a licensed person to look at it before they spend money.`,
        `Applicants whose certificates, experience letters or civil documents are not in English or French, or come from more than one country.`,
        `Families in the UAE where one person has the job offer and the spouse and children plan to apply with them.`,
      ],
      note: `Who it is not for: anyone who wants to buy a job, a job offer or an LMIA. We do not sell them, we are not a recruiter for jobs in Canada, and no honest company can sell them. If you have no employer yet, message us and we will explain what has to be in place first. For a short visit instead of work, see our <a href="/canada-visa/">Canada visit visa service</a>.`,
    },
    {
      h: `Canada work permit or Canada work visa: is it the same?`,
      p: `In everyday speech, yes. Canada's official term is "work permit": the document that allows you to work there. Many people in the UAE search for a "Canada work visa" or a "Canada work visa from Dubai", and they mean the same thing.`,
      note: `There is one real difference to know. The work permit is about working. Entering the country is a separate question: depending on your nationality you may also need a visitor visa or an eTA to travel to Canada; when a permit is approved from outside Canada your representative confirms this for your case.`,
    },
    {
      h: `Which type of Canada work permit do I need?`,
      p: `IRCC describes employer-specific permits and open permits. For an employer-specific permit the job is either LMIA-based or LMIA-exempt. According to IRCC, you cannot choose which type of permit you get: it follows from your job and your situation.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th></th><th>LMIA-based</th><th>LMIA-exempt</th><th>Open work permit</th></tr></thead><tbody>
<tr><td>Job offer needed?</td><td>Yes</td><td>Yes</td><td>No</td></tr>
<tr><td>What the employer does first</td><td>Applies to Employment and Social Development Canada (ESDC) for an LMIA</td><td>Submits the offer of employment to IRCC in the Employer Portal</td><td>Nothing</td></tr>
<tr><td>What you receive</td><td>Copy of the positive LMIA with its file number, job offer letter and contract</td><td>Offer of employment number and contract</td><td>Not applicable</td></tr>
<tr><td>Who you can work for</td><td>The employer, job and place named on the permit</td><td>The employer, job and place named on the permit</td><td>Most employers in Canada</td></tr>
<tr><td>Who it suits</td><td>Most people hired directly from the UAE</td><td>Jobs that Canada's rules exempt from an LMIA</td><td>Special situations only, set by IRCC</td></tr>
</tbody></table></div>
<p>If a Canadian company offered you a job while you live in the UAE, an employer-specific permit is almost always the one that applies. Your representative tells you which route your job is on.</p>`,
    },
    {
      h: `What must my employer do first?`,
      p: `You cannot start an employer-specific application alone. The employer completes one of two steps before you apply.`,
      list: [
        `LMIA job: the employer applies to ESDC. An LMIA is a Labour Market Impact Assessment, a document that looks at what effect hiring a foreign worker would have on Canada's job market. A positive LMIA shows that a foreign worker is needed for the job and that no Canadian or permanent resident is available to do it.`,
        `According to ESDC, the LMIA fee is CAD 1,000 for each position, as of December 2026. Some caregiver positions and some on-farm primary agriculture positions are exempt from it.`,
        `LMIA-exempt job: the employer submits the offer of employment to IRCC through the Employer Portal and pays the CAD 230 employer compliance fee. You then receive an offer of employment number: the letter "A" followed by 7 digits. It can be used once.`,
        `Language: on its high-wage page ESDC says that normally only English or French can be listed as a language requirement of the job in an LMIA application.`,
      ],
      note: `IRCC is strict about the order on the exempt route. If the employer has not submitted the offer and paid its fee before your application goes in, the work permit is refused. An offer number is also not an approval: IRCC states that the offer is not vetted before your application is assessed.`,
    },
    {
      h: `How much does a Canada work permit cost?`,
      p: `The government fees below come from the IRCC fee list and from ESDC, in Canadian dollars, as of December 2026. The last column matters as much as the amount.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Item</th><th>Amount</th><th>Who pays</th></tr></thead><tbody>
<tr><td>Work permit application fee</td><td>CAD 155 per person</td><td>You, to IRCC</td></tr>
<tr><td>Biometrics</td><td>CAD 85 per person, or CAD 170 at most for a family applying together</td><td>You, to IRCC</td></tr>
<tr><td>Open work permit holder fee</td><td>CAD 100</td><td>You, on top of the CAD 155, only for an open work permit</td></tr>
<tr><td>LMIA fee</td><td>CAD 1,000 per position</td><td>The employer. It cannot be paid by the worker or recovered from the worker.</td></tr>
<tr><td>Employer compliance fee (LMIA-exempt job)</td><td>CAD 230</td><td>The employer</td></tr>
<tr><td>Recruitment fees</td><td>Nothing from the worker</td><td>The employer</td></tr>
<tr><td>Medical exam, police certificates, translation, attestation</td><td>Not set by IRCC. Depends on the clinic, the country and the number of documents.</td><td>You</td></tr>
<tr><td>Our service fee</td><td>Confirmed in writing before you pay</td><td>You</td></tr>
</tbody></table></div>
<p>Our service fee is separate from every government fee. You receive it in writing before you pay anything, with the government fees listed on their own lines. Some applicants are exempt from some IRCC fees, and your representative tells you if that applies to you.</p>`,
    },
    {
      h: `Which documents do I need?`,
      p: `These lists follow IRCC's forms and documents page for people applying from outside Canada. Your representative confirms the exact list for your case, and our Dubai team collects the papers and checks that nothing on that list is missing.`,
      html: `<h3>Every applicant</h3><ul>
<li>Application for Work Permit Made Outside of Canada (form IMM 1295)</li>
<li>A copy of your valid passport</li>
<li>One photo that meets the visa photo specifications</li>
<li>Use of a Representative form (IMM 5476), because a representative acts for you</li>
<li>For family members applying with you: marriage certificate, Family Information Form (IMM 5707) and, for common-law partners, form IMM 5409</li>
</ul>
<h3>Employer-specific permit</h3><ul>
<li>A letter from your current employer</li>
<li>Reference letters from past employers</li>
<li>Proof of past work experience, such as pay slips</li>
<li>Proof that you meet the requirements of the job, for example a licence or certificate</li>
<li>Your resume</li>
<li>LMIA job: a copy of the positive LMIA and its file number, the employment contract and the job offer letter</li>
<li>LMIA-exempt job: the employment contract and the offer of employment number</li>
<li>Work in Quebec: a Quebec Acceptance Certificate (CAQ) for a paid job of more than 30 days</li>
</ul>
<h3>Extras for UAE residents</h3><ul>
<li>Proof of your immigration status in the country where you apply. For a UAE resident this is the residence visa and the Emirates ID.</li>
<li>Certified translations of every document that is not in English or French. Arabic, Urdu, Hindi and other language documents are the usual ones.</li>
<li>A police certificate, if one is requested. People who lived in more than one country may need more than one.</li>
<li>Proof of a medical exam, if one is required for you.</li>
<li>Proof of funds for yourself and your family.</li>
</ul>
<p>Our <a href="/documents-clearing-services/">documents clearing and attestation service</a> covers the attestation and legal translation of these papers.</p>`,
    },
    {
      h: `How to apply for a Canada work permit from Dubai, step by step`,
      p: `This is the order of work when you apply through us.`,
      html: `<ol>
<li><strong>First contact.</strong> You tell us about your job offer, your profession and your UAE residence status. If you have no employer yet, we explain what has to be in place before an application can start.</li>
<li><strong>Meet your representative.</strong> We give you the name of the licensed Canadian immigration representative who will handle your case. You check that name on the official public register before you pay.</li>
<li><strong>Fee in writing.</strong> You receive our service fee in writing, with government fees shown separately. You sign form IMM 5476 so that IRCC knows who represents you.</li>
<li><strong>Advice on your case.</strong> The representative looks at your offer and your background, tells you which permit type applies and gives the document list.</li>
<li><strong>Employer's part.</strong> Your employer completes the LMIA or submits the offer of employment, and sends you the LMIA copy or the offer number with the contract.</li>
<li><strong>Documents in Dubai.</strong> Our team collects your papers, checks the set is complete against the list and arranges translation, attestation and police clearance where they are needed.</li>
<li><strong>Application.</strong> The representative prepares the forms from your documents. You read and confirm every answer. The application goes to IRCC online, and the IRCC fees are paid by card at that stage.</li>
<li><strong>Biometrics.</strong> After the biometrics instruction letter arrives, you book the appointment and give your fingerprints and photo. Book early.</li>
<li><strong>Further requests.</strong> If IRCC asks for a medical exam or another document, the representative tells you what is needed and we help you get it.</li>
<li><strong>Decision.</strong> IRCC decides. The representative explains the result, and tells you what you need to travel if the permit is approved.</li>
</ol>`,
    },
    {
      h: `What must my employer pay for?`,
      p: `Many workers in the UAE are told that they must "share" the employer's costs. ESDC's rules say the opposite. For low-wage positions, its requirements page (dated 9 December 2026) puts these duties on the employer:`,
      list: [
        `The LMIA fee. It cannot be paid by the worker or recovered from the worker, and ESDC does not refund it if the application is refused or withdrawn.`,
        `Recruitment costs. Employers, and anyone recruiting for them, may not charge or recover recruitment fees from the worker, directly or indirectly. An employer that fails this gets a negative LMIA decision.`,
        `Transport. The employer pays round-trip transport between your home country and the place of work in Canada.`,
        `Housing. The employer must provide suitable, affordable housing or make sure it is available. Affordable means the cost of shelter is under 30% of your income before tax.`,
        `Health insurance. The employer pays for private emergency health insurance until your provincial cover starts, and it is not charged to you.`,
        `A written agreement. You and the employer sign an employment agreement in English or French on or before your first day of work.`,
      ],
      note: `One more rule explains why some low-wage offers never move forward: ESDC does not handle low-wage LMIA applications for jobs in a census metropolitan area where unemployment is 6% or higher, with some exemptions.`,
    },
    {
      h: `How do I check a Canada job offer before I pay anyone?`,
      list: [
        `Ask which route the job is on. A real employer can tell you whether it will give you an LMIA file number or an offer of employment number.`,
        `Ask for the documents IRCC expects: the job offer letter and the employment contract, plus the copy of the positive LMIA where an LMIA is needed.`,
        `Look at who is asked to pay. A demand that you pay for the LMIA or for the job itself is a warning sign.`,
        `Check that the employer is not on IRCC's public list of employers that are ineligible because they did not follow the conditions.`,
        `Check the person advising you. According to IRCC, anyone who is paid for Canadian immigration advice or representation must be authorised: a licensed consultant, a lawyer or a Quebec notary. IRCC will not deal with a paid representative who is not.`,
        `Compare names, dates and job titles across the offer, the contract and your passport.`,
      ],
      note: `If you are unsure, do not pay and do not resign from your job in the UAE. Bring the offer to us and the representative will look at it before any application is started.`,
    },
    {
      h: `Why are Canada work permit applications refused?`,
      p: `IRCC lists these reasons on its eligibility page, and says an application can also be refused for other reasons:`,
      list: [
        `Medical inadmissibility.`,
        `A criminal record. A police certificate may be requested.`,
        `Security concerns.`,
        `Misrepresentation. This includes a false job offer or a fake LMIA, even if somebody else prepared it for you.`,
        `An employer that is on the ineligible list.`,
      ],
      html: `<p>You must also meet the general requirements: enough money for yourself, your family and the return home, all the required documents, and proof that you will leave Canada before the permit expires.</p><h3>Common mistakes in documents</h3><ul>
<li>A passport that expires soon. The permit cannot be valid for longer than the passport, so renew it first.</li>
<li>Names or dates of birth spelt differently on the passport, the certificates and the contract.</li>
<li>Experience letters with no dates, job title or duties.</li>
<li>Documents in another language sent without a certified translation.</li>
<li>Leaving a question blank or hiding an earlier visa refusal. Always give the full, true answer.</li>
</ul>`,
    },
    {
      h: `How long does it take, and how long is the permit valid?`,
      p: `We do not publish a time on this page, because IRCC's times change during the year and differ by country. The current figure is on the "check processing times" tool on canada.ca, and your representative reads it with you before you plan a resignation or a flight.`,
      list: [
        `Validity: according to IRCC, most work permits are valid for 1 to 2 years. A permit is never valid for longer than your passport or your biometrics.`,
        `What the permit shows: the type of work, the employer, the place of work and the date it ends.`,
        `On arrival: get a Social Insurance Number (SIN), which you need to work and be paid, and make sure you have health cover until the provincial plan starts.`,
        `While you work: keep to the employer, job and location named on the permit.`,
      ],
    },
    {
      h: `Why use Efficient Group for a Canada work permit from the UAE?`,
      list: [
        `We are in Al Qusais, Dubai, and have been working since 2010. You can meet the people who hold your documents.`,
        `Documents, attestation and translation are arranged in one place, so you do not carry papers between several offices.`,
        `The immigration work is done by a licensed Canadian representative, whose name you get before you pay and can check on the official public register.`,
        `We do not sell jobs, job offers or LMIAs, and we do not ask a worker to pay an employer's fee.`,
        `Government fees and our service fee are shown separately and in writing.`,
      ],
      note: `Efficient Group of Companies is a private company. We are not a government office and we are not part of or affiliated with the Government of Canada. The forms are available on canada.ca, and you can apply there directly, free of any agent fee. We also help with the <a href="/uk-work-permit/">UK work permit</a>, the <a href="/poland-work-permit/">Poland work permit</a> and other <a href="/services/#europe-work-permits">Europe work permits</a>.`,
    },
    {
      h: `Canada work permit: frequently asked questions`,
      html: faq([
        [`Is a Canada work permit the same as a Canada work visa?`, `In daily use, yes. "Work permit" is Canada's official term for the document that lets you work there, and many people call it a work visa. Depending on your nationality you may also need a visitor visa or an eTA to travel, which your representative confirms.`],
        [`Can I get a Canada work permit without a job offer?`, `Not an employer-specific one. That permit needs a job offer and either a positive LMIA or an offer of employment number from the employer. An open work permit needs no job offer, but IRCC gives it only in special situations, and you cannot simply choose it.`],
        [`How much does a Canada work permit cost in 2026?`, `As of December 2026, IRCC charges CAD 155 per person for the work permit and CAD 85 per person for biometrics. Medical exams, police certificates, translations and our service fee are extra. We confirm our fee in writing before you pay.`],
        [`Who pays for the LMIA?`, `The employer pays. ESDC sets the LMIA fee at CAD 1,000 per position and says it cannot be paid by the worker or recovered from the worker. For an LMIA-exempt job, the employer pays a CAD 230 compliance fee to IRCC instead.`],
        [`Do you provide jobs in Canada?`, `No. We do not provide jobs, job offers or LMIAs, and we are not a recruiter for Canadian employers. Our service starts when you have, or are about to receive, an offer from a real employer. Never pay anyone for a job offer.`],
        [`Who handles my application, and are they licensed?`, `A licensed Canadian immigration representative we work with gives the advice and handles your application. We tell you who it is before you pay, so you can check the official public register. Our Dubai team handles documents, translation, attestation and police clearance.`],
        [`How long is a Canada work permit valid?`, `Most work permits are valid for 1 to 2 years, according to IRCC. A permit is never valid for longer than your passport or your biometrics, so check your passport's expiry date before you apply and renew it first if it ends soon.`],
        [`Can UAE residents apply for a Canada work permit from Dubai?`, `Yes. Applications from outside Canada are made online, so you can apply while living in the UAE. IRCC asks for proof of your immigration status in the country where you apply, which for a UAE resident is the residence visa and Emirates ID.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The official pages behind the facts on this page, checked on 23 December 2026. Rules and fees change, so read them again before you apply.`,
      html: sources([
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside/eligibility.html`, `IRCC: Work permit, eligibility when applying from outside Canada`],
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/permit-outside/forms-documents.html`, `IRCC: Work permit, forms and documents`],
        [`https://ircc.canada.ca/english/information/fees/fees.asp`, `IRCC: Fee list`],
        [`https://www.canada.ca/en/employment-social-development/services/foreign-workers/median-wage/low/requirements.html`, `ESDC: Program requirements for low-wage positions`],
        [`https://www.canada.ca/en/employment-social-development/services/foreign-workers/median-wage/high/requirements.html`, `ESDC: Program requirements for high-wage positions`],
        [`https://www.canada.ca/en/immigration-refugees-citizenship/services/immigration-citizenship-representative/choose.html`, `IRCC: Choose an immigration or citizenship representative`],
      ]),
    },
  ],
};

export default page;
