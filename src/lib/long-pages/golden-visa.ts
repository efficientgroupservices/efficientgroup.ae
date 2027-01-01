// Golden Visa in Dubai (long service page, 2,500+ words). Written on 1 Jan 2027 (Dubai date) from these official pages, all opened that day:
//   u.ae "Golden visa" (updated 30 Dec 2026), "Residence visa for families of employees" (28 Sep 2026), "Health conditions for UAE residence visa"
//     (9 Nov 2026) and "Blue visa" (30 Dec 2026).
//   ICP "Golden Residency Guide" and "Green Residency Guide" (both last updated 16 Dec 2026), "Issuing Residency Permit", "Issuance of a visa to complete
//     Golden Residency procedures (6 months - multiple entry)", "Issuance of a Residence Visa for Individuals with Specialized Talents" and "Issuance of a
//     Golden Residency Visa for Scientists and Specialists" (all four last updated 11 Dec 2024), the ICP FAQ (modified 8 Oct 2026), "What is Golden
//     Residency?" (5 Sep 2023) and the ICP news item on "Your Golden Residency Visa in One Touch" (25 Apr 2023).
//   GDRFA Dubai "Issuing a golden residence permit (investors)" (read on the official mirror alsaada.gdrfad.gov.ae; no update date shown),
//     "Issuance of a golden residence permit (Geniuses of talent)" (no date shown), "Issuing a golden residence permit (specialized scientists)"
//     (updated 18/05/2023) and "Issuing a visa to a foreigner who owns property" (updated 12/08/2024).
//   Dubai Land Department "Request for Golden Visa - Investor", "Golden Visa Application - Retiree", its FAQ page and its news items on the Golden Cube
//     centre (3 Feb 2022) and the Cube centre's e-property residence system (29 Mar 2023).
//   MOHRE "Issuance of a New Work Permit - Work Permits of Golden Visa Holders" (page metadata modified 31 Dec 2026).
//   KHDA "Golden Visa for outstanding educators in Dubai's private education sector" (updated 12 Nov 2026).
//   Government of Dubai Media Office, 18 Apr 2022: the Cabinet's executive regulations on entry and residence (Golden Residence benefits).
// Could NOT be opened on 1 Jan 2027: GDRFA Dubai's "Golden Residency" overview page and its list of golden visa services, the Ministry of Culture's
//   golden visa recommendation page, the Emirates Health Services medical fitness page and ICP's Emirates ID fee page. So the page gives no separate
//   figure for the medical test or the Emirates ID outside the Dubai Land Department's bundle, and says where to check.
// Where official pages differ, the page says so: ICP and the Dubai Land Department list 10 years for every category, while u.ae's table shows 5 years for
//   real estate investors, entrepreneurs and high school students, and one part of GDRFA Dubai's investor page still describes a 5-year real estate visa.
// Not stated on purpose: a lien or sale ban on mortgaged property (no page opened today states it), rules for jointly owned property (the investor
//   page of the Dubai Land Department does not state them) and any total that an authority does not print itself.
// Figures are "as of January 2027" and name their source. Re-check the official page before changing a number.
// Guide on the same topic: content/posts/the-uae-golden-visa-a-comprehensive-guide-to-long-term-residency-in-the-uae.html. Corrected in the same commit:
//   the mortgage rule for Dubai property (AED 2 million must be paid, with a bank no-objection letter) and the 5 or 10 year answer (u.ae's table).

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2027-01-01',
  lead: `A Golden Visa in Dubai is a long-term UAE residence permit, normally for 10 years, that you hold in your own name without an employer or any other sponsor. It is open to property owners, investors, entrepreneurs, senior professionals, people with recognised talent, top students and a few other groups, and each group has its own published conditions. Efficient Group of Companies checks which route fits you, prepares the file and submits it through the right channel: GDRFA Dubai, the federal authority ICP or the Dubai Land Department.`,
  sections: [
    {
      h: `Golden Visa in Dubai: the short answer`,
      p: `These are the facts most people ask us for first. Each one comes from an official page, and each is explained further down.`,
      list: [
        `Length: the Golden Residency guide of the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) lists 10 years for every category, renewed when you still meet the conditions.`,
        `No sponsor: you do not need an employer or a partner to hold the visa, and you can sponsor your husband or wife, your children of any age and your parents.`,
        `The three routes we see most in Dubai: property with at least AED 2 million paid, a salary of at least AED 30,000 a month in a senior job with a bachelor's degree, and an investment of at least AED 2 million as a deposit or company capital.`,
        `GDRFA Dubai lists a residence permit fee of AED 1,100 plus two AED 10 charges, AED 500 more if you are inside the country, and an expected time of 48 hours (as of January 2027).`,
        `For property owners, the Dubai Land Department (DLD) lists one bundle of AED 9,884.75 that includes the medical test and a 10-year Emirates ID, with 7 to 10 business days.`,
        `The authorities decide every application. A consultant cannot promise an approval or a date; what we can do is send a complete and correct file.`,
      ],
      note: `If you want the rules of every category in one place, read our <a href="/2024/10/12/the-uae-golden-visa-a-comprehensive-guide-to-long-term-residency-in-the-uae/">UAE Golden Visa guide</a>. This page is about the service: how we check your case, what we prepare and what it costs.`,
    },
    {
      h: `What does a Golden Visa give you, and is it 5 or 10 years?`,
      p: `The UAE Government portal u.ae describes the Golden Visa as a long-term residence visa that lets foreign talents live, work or study in the UAE. ICP, which runs the scheme, lists these benefits in its guide (last updated 16 December 2026):`,
      list: [
        `Long-term residence without a sponsor, renewed when the conditions are still met.`,
        `Residence permits for your spouse and children "regardless of their age", and for your parents.`,
        `The freedom to live, work, study and invest in the UAE.`,
        `The right to sponsor domestic workers under the UAE's rules.`,
        `A six-month, multiple-entry visa for applicants who are outside the UAE, so that they can come and complete the procedure.`,
        `If the holder dies, the family members he or she sponsors may stay until their own permits end.`,
      ],
      note: `On the length, the official pages do not say quite the same thing. ICP's guide and its FAQ give 10 years for every category, and DLD gives 10 years for property investors. The table on u.ae, updated on 30 December 2026, still shows 5 years for real estate investors, entrepreneurs and high school students, and 10 years for the others. We therefore confirm the length for your category with the authority when we apply, and we do not promise 10 years before it is issued.`,
    },
    {
      h: `Who can apply for a Golden Visa?`,
      p: `The table shows the main routes and the key condition of each one, as published by ICP in its Golden Residency guide (as of January 2027). The last column is the proof we ask you for first.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Route</th><th>Main condition (ICP)</th><th>First proof we ask for</th></tr></thead><tbody>
<tr><td>Real estate investor</td><td>One or more properties in the UAE worth at least AED 2 million in total, in your name. Finance from an approved local bank is allowed, and so are off-plan units from an approved developer.</td><td>Title deed, and the bank letter if the property is mortgaged</td></tr>
<tr><td>Investor in public investments</td><td>A deposit of at least AED 2 million in a UAE bank or investment fund, or a company with capital or a share of at least AED 2 million, or a company that pays at least AED 250,000 a year in federal taxes.</td><td>Deposit letter, or trade licence with the list of partners</td></tr>
<tr><td>Entrepreneur</td><td>A UAE small or medium business with yearly revenue of at least AED 1 million, or an idea approved by an accredited incubator or authority, or earlier ventures sold for at least AED 7 million in total.</td><td>Trade licence, accounts or the approval letter</td></tr>
<tr><td>Skilled professional</td><td>A valid UAE work permit and contract, a job at level one or two of the Ministry's classification, at least a bachelor's degree and a salary of at least AED 30,000 a month.</td><td>Labour contract, salary certificate and degree</td></tr>
<tr><td>Scientist or specialist</td><td>A recommendation from the named body, for example the Emirates Scientists Council or the ministry for your field.</td><td>The recommendation letter</td></tr>
<tr><td>Exceptional talent</td><td>Culture and art, sport, invention, digital technology and other fields, each with a recommendation or approval from a government body.</td><td>The recommendation or nomination letter</td></tr>
<tr><td>Outstanding student or graduate</td><td>Grade 12 with at least 95%, or a recent degree with a high grade point average from a qualifying university.</td><td>Attested certificate and transcript</td></tr>
<tr><td>Humanitarian pioneer</td><td>Five years with a recognised international, regional or non-profit organisation, or at least AED 2 million given to humanitarian work.</td><td>Letters or certificates from the organisation</td></tr>
</tbody></table></div>`,
      note: `ICP also lists frontline workers ("the first line of defence") as a 10-year category, without publishing conditions on its guide. ICP has an online eligibility checker on its smart services platform, and we use it with you before we collect any document.`,
    },
    {
      h: `Property owners: how does the AED 2 million rule work in Dubai?`,
      p: `This is the route most of our Dubai clients ask about. DLD runs its own service for it, called "Request for Golden Visa - Investor", and its page lists these conditions (as of January 2027):`,
      list: [
        `The purchase value of the property is AED 2 million or more at the time of purchase.`,
        `The property, one or more, is wholly owned by the investor and registered in the applicant's name.`,
        `The property may be mortgaged. The bank must then give a no-objection letter that shows the amount already paid and the balance, and DLD asks for proof that AED 2 million has been paid.`,
        `The applicant must be inside the UAE.`,
        `Only the applicant attends. DLD states that escorts and representatives cannot apply for the investor.`,
      ],
      note: `GDRFA Dubai says the same thing in another way on its property visa page: if at least AED 2 million of the property's value is paid, the owner is entitled to the golden residency. So a flat bought for AED 2.4 million with AED 900,000 paid so far does not yet fit this route. If your paid amount is lower, our <a href="/property-owner-visa/">property owner visa</a> page explains the ordinary residence for owners. ICP's guide adds that off-plan units count when they come from an approved local developer; ask us to check how this applies to your contract before you rely on it.`,
    },
    {
      h: `Where does a property owner apply, and what does DLD ask for?`,
      p: `DLD handles these applications at its Cube centres, where, according to DLD, the medical test, the health insurance and the GDRFA procedures for property residence are done in one place. Its page names the Cube at Al Manara, the Golden Cube and a Golden Visa office at Dubai World Trade Centre, plus three registration trustee offices. The documents DLD lists for the investor are short:`,
      list: [
        `Passport`,
        `The e-certificate of title or title deed`,
        `A personal photo`,
        `Emirates ID and a copy of the current residence permit, if you have them`,
        `For a mortgaged property, the bank's no-objection letter with the paid amount and the balance`,
      ],
      note: `DLD's four steps are: go to the service centre, hand in the requirements and pay, take the medical examination at the centre, and receive the residence permit by e-mail. It lists 7 to 10 business days. Because you must attend yourself, our part on this route is the preparation: we check the title deed and the bank letter against the rule, put the family papers in order and tell you what to take on the day. The centres' opening hours are on DLD's page.`,
    },
    {
      h: `Employees: can I get a Golden Visa on my salary?`,
      p: `Yes, if your job, degree and salary all meet the conditions together. ICP calls this group skilled professionals at senior occupational levels. GDRFA Dubai's service page for scientists and professionals lists the same conditions and these documents:`,
      list: [
        `A copy of your passport`,
        `A valid work contract in the UAE`,
        `A salary certificate that shows at least AED 30,000 a month`,
        `A bank statement that shows the salary transfers of the last six months`,
        `A degree certificate of at least bachelor's level`,
        `A licence to practise where the profession needs one, for example for doctors, pharmacists and teachers`,
        `Health insurance for you and your family`,
      ],
      note: `The job must be at the first or second level of the classification used by the Ministry of Human Resources and Emiratisation (MOHRE). ICP describes level one as chairpersons and chief executives and level two as specialists. So the first thing we look at is the occupation on your work permit. If your salary is between AED 15,000 and AED 30,000, ICP's Green Residency guide describes a five-year residence for skilled workers at levels one to three with a bachelor's degree: see our <a href="/green-visa/">Green visa</a> page.`,
    },
    {
      h: `Investors and entrepreneurs: what proof is accepted?`,
      p: `ICP's guide is strict on one point for investors in public investments: the capital must be fully owned by the investor and must not come from a loan, and documents must prove its source. GDRFA Dubai's investor page lists the papers for each route (as of January 2027):`,
      list: [
        `Deposit: proof of a deposit of at least AED 2 million in a bank in the UAE (investment bonds or sukuk are accepted), and proof of residence in Dubai.`,
        `Investment fund: a letter from an accredited UAE investment fund that shows a deposit of AED 2 million.`,
        `Company: the trade licence with the list of partners, the company's financial report for the last year, its bank statement for the last six months and its Federal Tax Authority registration.`,
        `Tax: a letter from the Federal Tax Authority that shows a contribution of at least AED 250,000 a year, with the trade licence and list of partners.`,
        `Free zone companies: a certificate from the free zone authority. GDRFA states that only commercial or industrial licences are accepted on the company route.`,
      ],
      note: `For entrepreneurs, u.ae asks for proof of the project and its value and a letter from a business incubator or the relevant authority in the emirate. If you are still choosing between a company and a deposit, our business setup team can explain what each licence type means for this route before you commit money.`,
    },
    {
      h: `Talents, scientists, students and teachers: who must recommend you?`,
      p: `On these routes the immigration file is the easy part. The recommendation is the real application, and it comes from a different body for each field. GDRFA Dubai and ICP name them:`,
      list: [
        `Culture and art: Dubai Culture or the Ministry of Culture. u.ae links to the Ministry's online service for creatives.`,
        `Inventors and innovators: the Ministry of Economy or the competent local authority, with a patent that adds value to the economy.`,
        `Athletes: the General Sports Authority or a local sports council such as the Dubai Sports Council.`,
        `Digital technology: the Emirates Council for Artificial Intelligence and Digital Transactions.`,
        `Scientists and researchers: the Emirates Scientists Council. Health specialists: the Ministry of Health and Prevention or the relevant local authority. Education specialists: the Ministry of Education or the relevant local authority.`,
        `Educators in Dubai's private early childhood centres, schools and universities: the Knowledge and Human Development Authority (KHDA) publishes the criteria. Its page says applications open from 11 January 2027 to 28 February 2027.`,
        `Students and graduates: no recommendation, but strict marks. ICP asks for Grade 12 with at least 95%, or a degree finished no more than two years ago from a top-100 university abroad (grade point average of at least 3.5) or from a category A or B university in the UAE (3.5 or 3.8), attested by the Ministry of Education.`,
      ],
      note: `We cannot nominate anyone, and nobody can buy a recommendation. What we do is tell you which body to approach, prepare the immigration file so that it is ready when the letter arrives, and submit it.`,
    },
    {
      h: `Which authority handles my application: GDRFA, ICP or DLD?`,
      p: `It depends on where you live and on your route. u.ae links to the golden visa services of ICP and of GDRFA Dubai, and DLD runs its own service for owners of Dubai property.`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Channel</th><th>Who uses it</th><th>How the application is made</th></tr></thead><tbody>
<tr><td>GDRFA Dubai</td><td>Applicants in Dubai: investors, professionals, scientists and talents. Its deposit route asks for proof of residence in Dubai</td><td>GDRFA's website or smart app with UAE Pass, a Customer Happiness Centre or an Amer centre</td></tr>
<tr><td>Dubai Land Department</td><td>Owners of Dubai property</td><td>In person at a Cube centre or a registration trustee office named by DLD</td></tr>
<tr><td>ICP</td><td>The federal channel for every category. Its six-month visa serves people who apply from outside the UAE</td><td>ICP's smart services website or app; ICP also lists its Customer Happiness Centres</td></tr>
</tbody></table></div>`,
      note: `ICP's older pages also describe a nomination request service and a package called "Your Golden Residency Visa in One Touch", announced in April 2023, which joins the visa, the change of status, the residence and the Emirates ID in one online request. For Dubai files, an Amer centre is one of the channels GDRFA lists: see <a href="/amer-services/">Amer services</a>.`,
    },
    {
      h: `How does our Golden Visa service work, step by step?`,
      p: `The order below is the one we follow for a Dubai file. It is built around the official steps, with our checks added before each one.`,
      list: [
        `Route check. You tell us about your property, salary, company or field. We compare it with the published conditions and run ICP's eligibility checker with you.`,
        `Written quotation. We list the government fees for your channel and our service fee on separate lines, so you see both before you decide.`,
        `Document review. We read every paper against the authority's list: names spelt as in the passport, passport validity, amounts, dates and stamps.`,
        `Attestation and translation, if a certificate needs it. Our <a href="/documents-clearing-services/">documents clearing</a> team handles this.`,
        `Health insurance. ICP asks for valid health insurance for the applicant and the family, so we check the policy before we apply.`,
        `Submission. We type and submit the application through the channel for your route, or prepare you for the DLD centre visit if you are a property owner.`,
        `Medical test and Emirates ID. u.ae explains that a residence permit needs a medical fitness test for communicable diseases such as HIV and tuberculosis, and the Emirates ID is issued with the residence. We book and follow both.`,
        `Delivery and family. When your permit is issued we start the applications for your family, and we record the expiry dates.`,
      ],
      note: `If the authority returns the file with a question, we answer it with you. We do not change documents or figures to make a case fit, and we will tell you plainly when a route does not suit you.`,
    },
    {
      h: `Which documents do I need for a Golden Visa?`,
      p: `Every route starts with the same base and then adds its own proof. ICP's residence permit service asks for a passport valid for at least six months, a personal photo and proof of eligibility for the Golden Residence. In practice we ask you for:`,
      list: [
        `Passport, valid for at least six months, and a recent photo`,
        `Your current UAE visa or residence permit and Emirates ID, if you have them`,
        `The proof for your route: title deed, deposit letter, trade licence and accounts, salary papers and degree, or the recommendation letter`,
        `A health insurance policy valid in the UAE for you and each family member`,
        `For your spouse: the certified marriage contract`,
        `For each child: the certified birth certificate`,
        `For parents: the papers listed in the family section below`,
      ],
      note: `DLD asks for certified marriage and birth certificates. If yours were issued outside the UAE, ask us early what certification and translation they need, because this step can take longer than the visa itself.`,
    },
    {
      h: `How much does a Golden Visa cost in Dubai?`,
      p: `There are two parts: the government fees, which are the same whoever submits the file, and our service fee. The table shows what each authority lists on its own service page (as of January 2027).`,
      html: `<div style="overflow-x:auto"><table><thead><tr><th>Authority and service</th><th>Fees it lists</th><th>Time it lists</th></tr></thead><tbody>
<tr><td>GDRFA Dubai: golden residence permit (investors, talents, scientists and professionals)</td><td>Residence permit fee AED 1,100; knowledge dirham AED 10; innovation dirham AED 10; AED 500 more if the applicant is inside the country; delivery AED 20 on the talent and scientist pages</td><td>48 hours</td></tr>
<tr><td>DLD: Golden Visa for a property investor, 10 years</td><td>Medical examination AED 700; Emirates ID for 10 years AED 1,153; residency permit AED 2,856.75; DLD fees AED 4,020; administrative fees AED 1,155. Total AED 9,884.75</td><td>7 to 10 business days</td></tr>
<tr><td>ICP: Golden Residence permit, 10 years</td><td>Application AED 100; issuance AED 100 for each year; smart services AED 100</td><td>2 days</td></tr>
<tr><td>ICP: six-month multiple-entry visa to complete the procedures</td><td>Application AED 100; issuance AED 1,000; smart services AED 100</td><td>2 days</td></tr>
<tr><td>MOHRE: work permit for a Golden Visa holder, paid by the employer</td><td>Federal fee AED 50; business centre commission of up to AED 72</td><td>2 working days</td></tr>
</tbody></table></div>`,
      note: `GDRFA's and ICP's lines cover the permit only. The medical test, the Emirates ID, health insurance, typing, attestation and translation come on top, and we could not open the health and Emirates ID fee pages on the day we wrote this, so we give no figure for them: check Emirates Health Services, the Dubai Health Authority and ICP, or ask us for today's amounts. Our own fee depends on the route and the number of family members, and we quote it in writing before you pay anything.`,
    },
    {
      h: `How long does a Golden Visa take?`,
      p: `The authorities publish expected times for their own step, not for the whole journey. As of January 2027, GDRFA Dubai lists 48 hours for issuing a golden residence permit, ICP lists 2 days for its residence and visa services, and DLD lists 7 to 10 business days for the property investor service, medical test included. The time you control is the time before submission: collecting bank letters, getting a recommendation and certifying documents can take much longer than the permit itself. These are the authorities' published figures, not a promise from us, and a file that is returned for a missing paper starts its clock again.`,
    },
    {
      h: `Can my family get Golden Visas too?`,
      p: `Yes. ICP states that a Golden Residence holder can sponsor a spouse, children of any age and parents. For ordinary residents, u.ae limits sons to those under 25, so this is one of the clearest advantages of the Golden Visa. DLD's investor page lists what it asks for (as of January 2027):`,
      list: [
        `Spouse and children: the sponsor's original Emirates ID and passport, a recent photo, health insurance, the certified marriage contract, certified birth certificates and an IBAN.`,
        `Sons and daughters over 18: an undertaking that they are not married.`,
        `If the mother is the sponsor: a no-objection letter from the father, attested by a notary.`,
        `Parents: a certified dependency certificate from the consulate, the certified birth certificate, a photo, health insurance and an IBAN.`,
        `DLD's fees: AED 318.75 to open the family sponsorship file, AED 5,774.50 for a family member's 10-year residence permit, the same amount for a parent's permit, and AED 100 added for each sponsored person.`,
      ],
      note: `u.ae adds that family members aged 18 or over must pass the medical fitness test at an approved health centre. According to the Government of Dubai Media Office, the rules approved in 2022 also let a Golden Residence holder sponsor domestic workers without a limit on their number. Our <a href="/family-dependents-visa/">family visa</a> page explains the family file in more detail.`,
    },
    {
      h: `Can I work, change jobs or live abroad with a Golden Visa?`,
      p: `The Golden Visa is a residence permit, so it does not replace a work permit when you take a job with a private company.`,
      list: [
        `Working: MOHRE has a work permit for establishments that employ a Golden Visa holder. The employer applies. MOHRE lists a two-year permit, a federal fee of AED 50 and 2 working days (as of January 2027).`,
        `Changing jobs: the Golden Visa has no employer as its sponsor. ICP describes renewal as depending on the conditions still being met, so a professional's salary, degree and job level matter again at renewal.`,
        `Living abroad: GDRFA Dubai states that Golden Residency holders are exempt from the 180-day rule, and that the residence becomes void only if it expires while the holder is outside the country.`,
        `Keeping the visa: the same renewal rule applies to investors, so selling the property or withdrawing the deposit should be expected to matter at renewal. Ask before you sell.`,
      ],
      note: `If you are employed and your company will apply for the work permit, our <a href="/employment-visa/">employment visa</a> page explains how MOHRE work permits are issued.`,
    },
    {
      h: `Can I apply from outside the UAE?`,
      p: `Partly. ICP issues a six-month, multiple-entry visa so that an eligible person can enter and complete the Golden Residence procedures. Its service page asks for a passport valid for at least six months, a photo, supporting documents that show eligibility and a health insurance policy valid in the UAE, and it lists a fine of AED 50 a day for staying after the visa ends. ICP's guide says this visa can be renewed for six more months. DLD's property service is different: the applicant must already be inside the UAE and must attend in person. So a property owner who lives abroad needs to plan a visit, and we prepare the file before the trip so that the days in Dubai are used well.`,
    },
    {
      h: `What if I do not meet the Golden Visa conditions?`,
      p: `Many people who ask us about the Golden Visa fit another long-term residence better. It is cheaper to find that out before you apply.`,
      list: [
        `Green residence: five years without a sponsor. ICP's guide lists skilled workers earning at least AED 15,000 a month, freelancers with an income of at least AED 360,000 in each of the last two years, and investors or partners.`,
        `Property owner residence: GDRFA Dubai issues a residence to a foreigner who owns a fully built property, with an ownership certificate and proof of an income of at least AED 10,000 a month or of financial stability.`,
        `Retirees: DLD lists a five-year renewable residence for owners aged 55 or over whose property has a purchase value of at least AED 1 million, with its own bundle of AED 6,984.75.`,
        `Blue residence: u.ae describes a 10-year visa for people with an exceptional contribution to protecting the environment.`,
      ],
      note: `We tell you which of these is realistic for you. If none fits today, we tell you what would need to change, for example the amount paid on your property or the level of your job.`,
    },
    {
      h: `Which mistakes delay a Golden Visa application?`,
      p: `These are the gaps between a file and the published conditions that we check for before submission.`,
      list: [
        `Counting the price of a mortgaged property when less than AED 2 million has been paid.`,
        `A property registered in a company's name or another person's name, when DLD asks for the applicant's own name.`,
        `A passport with less than six months of validity.`,
        `A salary certificate of AED 30,000 without six months of bank statements that show it arriving.`,
        `A job title that is not at MOHRE level one or two.`,
        `An investment paid for with borrowed money, or a licence that is not commercial or industrial on the company route.`,
        `Applying on a talent route before the recommendation letter exists.`,
        `A graduate applying more than two years after graduation.`,
        `No valid health insurance for the applicant or a family member.`,
        `Paying anyone who says an approval can be arranged. It cannot.`,
      ],
    },
    {
      h: `Golden Visa checklist before you contact us`,
      list: [
        `Decide which route you believe fits you, and one fallback.`,
        `Check your passport's expiry date.`,
        `Property owners: find the title deed and ask the bank for the paid amount in writing.`,
        `Employees: get a recent salary certificate, six months of statements and your degree.`,
        `Investors: get the deposit letter or the trade licence with the list of partners.`,
        `Talents and scientists: find out which body recommends people in your field.`,
        `List the family members you want to include, with their passports.`,
        `Check that everyone has health insurance valid in the UAE.`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply, and we also handle visas, work permits, business setup and PRO work. For the Golden Visa this is what we do:`,
      list: [
        `Check your route against the official conditions and tell you honestly if it fits.`,
        `Give you a written quotation with government fees and our fee on separate lines.`,
        `Review, attest and translate the documents that need it.`,
        `Type and submit the application through GDRFA Dubai or ICP, or prepare your file for the DLD centre.`,
        `Follow the medical test, the Emirates ID and the family applications until they are issued.`,
        `Remind you before anything expires.`,
      ],
      note: `We are not a government office and we do not issue visas. We cannot nominate you, influence a decision or shorten an authority's time. If you are comparing the UAE with residence schemes in Europe, our guide to <a href="/2024/11/20/golden-visa-requirements-a-comprehensive-guide-to-secure-your-path-to-residency/">golden visa requirements by country</a> sets them side by side.`,
    },
    {
      h: `Golden Visa in Dubai: frequently asked questions`,
      html: faq([
        [`Who is eligible for a Golden Visa in Dubai?`, `Investors, property owners, entrepreneurs, senior professionals, scientists, people with exceptional talent, outstanding students and humanitarian pioneers can apply. ICP publishes a condition for each group, for example property worth AED 2 million or a salary of at least AED 30,000 a month with a bachelor's degree and a senior job.`],
        [`How much does a Golden Visa cost in Dubai?`, `It depends on the channel. As of January 2027, GDRFA Dubai lists AED 1,100 plus two AED 10 charges, and AED 500 more inside the country. DLD lists AED 9,884.75 for property investors, including the medical test and a 10-year Emirates ID. Our service fee is quoted separately.`],
        [`Is the Golden Visa for 5 years or 10 years?`, `Ten years, according to ICP's Golden Residency guide, which lists 10 years for every category, and DLD, which lists 10 years for property investors. The table on u.ae still shows 5 years for real estate investors, entrepreneurs and high school students, so confirm your category when you apply.`],
        [`Can I get a Golden Visa with a mortgaged property?`, `Yes, if enough has been paid. DLD accepts a mortgaged property with a no-objection letter from the bank that shows the paid amount and the balance, and it asks for proof that AED 2 million has been paid. GDRFA Dubai states the same AED 2 million paid amount.`],
        [`How long does the Golden Visa take in Dubai?`, `As of January 2027, GDRFA Dubai lists 48 hours for issuing the permit, ICP lists 2 days, and DLD lists 7 to 10 business days for property investors. These are the authorities' expected times for a complete file. Collecting and attesting documents usually takes longer.`],
        [`Can I sponsor my parents on a Golden Visa?`, `Yes. ICP states that Golden Residence holders can sponsor their spouse, their children regardless of age and their parents. For parents, DLD asks for a certified dependency certificate from the consulate, a certified birth certificate, a photo, health insurance and an IBAN.`],
        [`Do I need a work permit if I have a Golden Visa?`, `Yes, to work for a private company. MOHRE issues a work permit to the establishment that employs a Golden Visa holder. The employer applies, and MOHRE lists a two-year permit, a federal fee of AED 50 and 2 working days, as of January 2027.`],
        [`Will I lose my Golden Visa if I stay outside the UAE for six months?`, `No. GDRFA Dubai states that Golden Residency holders are exempt from the 180-day rule. The residence becomes void only if it expires while the holder is outside the country, so renew it in time if you live abroad.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, all checked on 1 January 2027. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://icp.gov.ae/en/services/uae-golden-residency/`, `ICP: Golden Residency guide`],
        [`https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa`, `UAE Government portal: Golden visa`],
        [`https://www.gdrfad.gov.ae/en/services/8ea80da4-f43e-11eb-0320-0050569629e8`, `GDRFA Dubai: Issuing a golden residence permit (investors)`],
        [`https://www.gdrfad.gov.ae/en/services/8ea80daa-f43e-11eb-0320-0050569629e8`, `GDRFA Dubai: Issuing a golden residence permit (specialised scientists and professionals)`],
        [`https://gdrfad.gov.ae/en/services/2e7da546-f815-11eb-0320-0050569629e8`, `GDRFA Dubai: Issuing a golden residence permit (talents)`],
        [`https://dubailand.gov.ae/en/eservices/request-for-golden-visa-investor/`, `Dubai Land Department: Request for Golden Visa - Investor`],
        [`https://icp.gov.ae/en/services-details/?serviceid=64afe3c1035448005bd52e64`, `ICP: Issuing a residency permit (fees)`],
        [`https://icp.gov.ae/en/services-details/?serviceid=68f5bc8e8c587a0011cb16c9`, `ICP: Six-month visa to complete Golden Residency procedures`],
        [`https://mohre.gov.ae/en/services/work-permits-of-golden-visa-holders-2022`, `MOHRE: Work permits of Golden Visa holders`],
      ]),
    },
  ],
};

export default page;
