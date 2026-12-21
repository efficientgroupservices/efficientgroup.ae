// Two guides added on 16 December 2026: visit visa for parents from Pakistan, and checking a UAE job offer.
// Facts were checked on that date against the sources listed at the end of each article.
// Each guide has one plain reference link to another site (travelaxis.me, thejobseek.com), placed where it helps
// the reader, with descriptive link text. Do not add "partner" wording or more links to these sites.
import type { NewPost } from './articles';

const REVIEWED = '16 December 2026';

const sourceList = (links: [string, string][]) =>
  `<h2>Official sources</h2><p>Checked on ${REVIEWED}. Fees, salary rules and services change, so check these pages before you apply.</p><ul>${links
    .map(([href, text]) => `<li><a href="${href}" target="_blank" rel="noopener">${text}</a></li>`)
    .join('')}</ul>`;

const faq = (items: [string, string][]) =>
  `<h2>Frequently asked questions</h2>${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`;

export const guidePosts: NewPost[] = [
  // ------------------------------------------------------------------ Visit visa for parents from Pakistan
  {
    slug: 'visit-visa-for-parents-from-pakistan-to-dubai',
    date: '2026-12-16T18:00:00',
    title: 'Visit Visa for Parents from Pakistan to Dubai: Sponsor Rules, Documents, Cost',
    seoTitle: 'Visit Visa for Parents from Pakistan to Dubai (2026)',
    description:
      'How a UAE resident sponsors parents from Pakistan on a Dubai visit visa: AED 4,000 salary rule, 30/60/90-day fees, AED 1,000 deposit, documents and steps.',
    focus: 'visit visa for parents from pakistan to dubai',
    category: { name: 'Dubai Information', slug: 'dubai-information', path: '/category/dubai-information/' },
    image: { url: '/images/eg-visa-passport.jpg', alt: 'Passport ready for a UAE visit visa application', width: 1600, height: 1200 },
    html: `
<p><strong>Short answer:</strong> if you live in Dubai on a residence visa and earn at least <strong>AED 4,000 a month</strong>, you can sponsor your father or mother from Pakistan on a visit visa for 30, 60 or 90 days. You apply to GDRFA Dubai online, in the GDRFA app or at an Amer centre. A single-entry visa costs AED 200, AED 300 or AED 400 plus 5% VAT, plus medical insurance and a refundable AED 1,000 deposit. Most applications are decided within 48 hours.</p>

<p>This guide is for UAE residents bringing their parents from Pakistan for a visit. If you want your parents to live with you in the UAE, that is a residence visa, which has different and stricter rules (see the section below).</p>

<h2>Who can sponsor parents on a Dubai visit visa?</h2>
<p>GDRFA Dubai sets the sponsor's minimum monthly salary by how closely the visitor is related to you. Parents are first-degree relatives, so the lowest band applies.</p>
<table>
<thead><tr><th>Visitor</th><th>Relationship</th><th>Sponsor's minimum monthly salary</th></tr></thead>
<tbody>
<tr><td>Father, mother, spouse, son, daughter</td><td>First degree</td><td>AED 4,000</td></tr>
<tr><td>Brother, sister, grandparents, grandchildren, uncles, aunts, cousins</td><td>Second and third degree</td><td>AED 8,000</td></tr>
<tr><td>Friend</td><td>Not related</td><td>AED 15,000</td></tr>
</tbody>
</table>
<p>As well as the salary, the sponsor needs:</p>
<ul>
<li>A valid UAE residence visa and Emirates ID. To apply through GDRFA Dubai, the residence visa must be issued in Dubai. Residents of other emirates apply through ICP.</li>
<li>Proof of income: a salary certificate if you work for a government, semi-government or free zone employer; your employment contract if you work for a private company; or the partnership contract if you own a business.</li>
<li>Proof of where your parents will stay, usually your tenancy contract (Ejari).</li>
</ul>

<h2>Visit visa or residence visa for parents?</h2>
<table>
<thead><tr><th></th><th>Visit visa</th><th>Residence visa for parents</th></tr></thead>
<tbody>
<tr><td>Purpose</td><td>A visit of 30, 60 or 90 days</td><td>Living with you in the UAE</td></tr>
<tr><td>Validity</td><td>30, 60 or 90 days; stays of up to 120 days a year with extensions</td><td>Issued for one year and renewed</td></tr>
<tr><td>Sponsor salary</td><td>AED 4,000 a month for parents</td><td>Higher, and assessed case by case</td></tr>
<tr><td>Best for</td><td>Holidays, family events, the cooler winter months</td><td>Parents who depend on you and will stay long term</td></tr>
</tbody>
</table>
<p>For long-term family sponsorship, see our <a href="/family-dependents-visa/">family and dependents visa</a> service.</p>

<h2>How much does it cost?</h2>
<p>These are GDRFA Dubai's published fees for the visit visa for a relative or friend:</p>
<table>
<thead><tr><th>Item</th><th>30 days</th><th>60 days</th><th>90 days</th></tr></thead>
<tbody>
<tr><td>Single-entry visa fee (plus 5% VAT)</td><td>AED 200</td><td>AED 300</td><td>AED 400</td></tr>
<tr><td>Multiple-entry visa fee (plus 5% VAT)</td><td>AED 300</td><td>AED 500</td><td>AED 700</td></tr>
<tr><td>Medical insurance</td><td>AED 40</td><td>AED 60</td><td>AED 90</td></tr>
</tbody>
</table>
<p>On top of the visa fee and insurance:</p>
<ul>
<li><strong>Refundable deposit:</strong> AED 1,000 for a single-entry visa (AED 2,000 guarantee for multiple entry), plus a AED 20 deposit service fee and a AED 40 collection and refund fee.</li>
<li><strong>If your parent is already in the UAE</strong> when you apply: AED 10 Knowledge Dirham, AED 10 Innovation Dirham and an AED 500 inside-the-country fee.</li>
</ul>
<p><strong>Example:</strong> a 90-day single-entry visa for one parent applying from Pakistan comes to roughly AED 1,570 paid upfront: the AED 400 visa fee plus VAT, AED 90 insurance, the AED 1,000 deposit and the AED 60 deposit charges. AED 1,000 of that is the deposit you get back after your parent leaves the UAE on time. GDRFA notes that the final total can vary with each case, so check the amount on screen before you pay.</p>
<p>These are government fees only. If a typing centre or agency applies for you, it will add its own service charge.</p>

<h2>Documents you need</h2>
<h3>From you (the sponsor)</h3>
<ul>
<li>Emirates ID and passport copy with your UAE residence visa</li>
<li>Salary certificate, employment contract or partnership contract (see above)</li>
<li>Tenancy contract or other proof of accommodation</li>
</ul>
<h3>From your parents</h3>
<ul>
<li>Passport copy, valid for at least 6 months</li>
<li>Recent personal photo (GDRFA asks for two)</li>
<li>Pakistani identity card (CNIC). GDRFA lists the national identity card as a requirement for nationals of Pakistan, Iraq, Iran and Afghanistan.</li>
</ul>
<h3>Proof that they are your parents</h3>
<p>GDRFA asks you to prove the relationship. For parents, the usual document is <strong>your own birth certificate</strong>, which names your father and mother. For a mother visiting with your father, their marriage certificate may also be asked for. Gulf News reports that GDRFA expects these certificates to be attested.</p>
<p>For a Pakistani birth certificate, use the NADRA birth certificate and attest it in two steps:</p>
<ol>
<li><strong>Ministry of Foreign Affairs, Pakistan:</strong> at its office in Islamabad or one of its camp offices in Karachi, Lahore, Peshawar or Quetta. The UAE missions will not attest a Pakistani document without this first stamp.</li>
<li><strong>UAE Embassy in Islamabad or UAE Consulate General in Karachi:</strong> apply online on the UAE Ministry of Foreign Affairs website with UAE PASS. The attestation is digital: you receive the document by email, certified by both the UAE mission and the UAE Ministry of Foreign Affairs, and the original comes back by courier. The UAE Embassy asks for copies of the CNIC and passport of the father, mother and child with a birth certificate.</li>
</ol>
<p><strong>Tip:</strong> make sure the names on your birth certificate, your passport and your parents' passports and CNICs are spelled the same way. Spelling differences are a common reason for applications being sent back.</p>

<h2>How to apply, step by step</h2>
<ol>
<li><strong>Choose the visa:</strong> single or multiple entry, and 30, 60 or 90 days. Choose a length that covers the whole trip, because extensions cost extra.</li>
<li><strong>Apply:</strong> log in to GDRFA Dubai's Smart Services (website or app) with UAE PASS, or go to an Amer centre or a GDRFA Customer Happiness Centre. Search for the visit visa for a relative or friend (single or multiple entry).</li>
<li><strong>Fill in the details</strong> of the parent you are sponsoring and upload the documents. Each parent needs a separate application.</li>
<li><strong>Pay</strong> the visa fee, insurance and deposit.</li>
<li><strong>Wait for the decision:</strong> most applications take around 48 hours. The visa is issued electronically. Send a copy to your parents.</li>
<li><strong>Travel:</strong> your parents must enter the UAE within 60 days of the visa being issued.</li>
</ol>

<h2>What your parents need on the Pakistan side</h2>
<p>Before they fly, your parents should carry their passport (with at least 6 months' validity), a printed copy of the UAE visa, their CNIC and their return ticket. Airlines check travel documents at check-in in Pakistan, so keep copies of your Emirates ID and your address in Dubai with them too.</p>
<p>If your parents need help preparing documents in Pakistan, Travelaxis, a visa consultancy with offices in Lahore and Dubai, has a guide to the <a href="https://travelaxis.me/visit-visa/uae/">UAE visit visa from Pakistan</a> that covers the paperwork on the Pakistan side.</p>

<h2>While they are in the UAE: extending and leaving</h2>
<ul>
<li><strong>Extensions:</strong> GDRFA allows extensions from inside the UAE, subject to approval, so long as the total stay stays within 120 days a year. Apply before the visa expires.</li>
<li><strong>Overstay:</strong> staying past the visa's expiry leads to fines and can affect future visas. Plan the return flight early.</li>
<li><strong>Getting the deposit back:</strong> the deposit is refunded after your parent leaves the UAE within the visa period.</li>
</ul>

<h2>Single or multiple entry, 30, 60 or 90 days: which to choose</h2>
<table>
<thead><tr><th>Your plan</th><th>Good fit</th><th>Why</th></tr></thead>
<tbody>
<tr><td>One visit of up to a month, for example for Eid or a family event</td><td>30-day single entry</td><td>The cheapest option: AED 200 plus VAT, with AED 40 insurance</td></tr>
<tr><td>A winter stay of two to three months</td><td>90-day single entry</td><td>One fee covers the whole stay, so there is no extension to arrange</td></tr>
<tr><td>Your parents may travel to Saudi Arabia for Umrah, or home to Pakistan, and come back on the same visa</td><td>Multiple entry</td><td>They can leave and re-enter while the visa is valid. It costs more, and the guarantee is AED 2,000</td></tr>
<tr><td>Not sure how long they will stay</td><td>Choose the longer visa</td><td>Extending from inside the UAE costs extra and needs approval</td></tr>
</tbody>
</table>
<p>Remember that the total stay is limited to 120 days a year, including extensions.</p>

<h2>Practical tips for elderly parents</h2>
<ul>
<li><strong>Health cover:</strong> the medical insurance included with the visa is basic. If your parents have a long-term illness, consider extra travel health insurance that covers existing conditions, and pack enough medicine for the whole stay in its original packaging with the prescription.</li>
<li><strong>Medicines:</strong> some medicines that are sold over the counter in Pakistan are controlled in the UAE. Check with the UAE Ministry of Health and Prevention before your parents pack anything strong, such as painkillers or sleeping tablets.</li>
<li><strong>Airport help:</strong> airlines offer wheelchair assistance on request, free of charge. Book it when you buy the ticket.</li>
<li><strong>Summer heat:</strong> the months from June to September are very hot in the UAE. Many families plan parents' visits between November and March.</li>
<li><strong>Keep copies:</strong> keep a copy of the visa, your Emirates ID and your address on your parents' phones and on paper.</li>
</ul>

<h2>Checklist before you apply</h2>
<ul>
<li>Your salary is at least AED 4,000 a month and your salary document shows it.</li>
<li>Your residence visa was issued in Dubai (otherwise apply through ICP).</li>
<li>Each parent's passport is valid for at least 6 more months.</li>
<li>You have each parent's CNIC copy and photos.</li>
<li>Your birth certificate (and, if needed, your parents' marriage certificate) is attested, and the names match the passports.</li>
<li>Your tenancy contract is valid.</li>
<li>You have budgeted for the visa fee, VAT, insurance and the refundable AED 1,000 deposit for each parent.</li>
</ul>

<h2>Common reasons applications are delayed or refused</h2>
<ul>
<li>Your salary is below AED 4,000, or the salary document does not show it clearly.</li>
<li>Your residence visa was issued in another emirate, but you applied through GDRFA Dubai (apply through ICP instead).</li>
<li>Kinship documents are missing, unattested or spelled differently from the passports.</li>
<li>A passport has less than 6 months' validity.</li>
<li>The CNIC is missing.</li>
</ul>

<h2>How Efficient Group of Companies can help</h2>
<p>We are a PRO and visa services company in Dubai. For a parents' visit visa we can:</p>
<ul>
<li>check your documents before you apply</li>
<li>arrange attestation and legal translation</li>
<li>submit the application through the official channels</li>
<li>handle extensions</li>
</ul>
<p>The decision is always GDRFA's or ICP's. Nobody can guarantee approval. See our <a href="/uae-visa-services/">UAE visa services</a> and <a href="/amer-services/">Amer services</a>, or message us on WhatsApp.</p>

${faq([
  ['What salary do I need to sponsor my parents on a visit visa in Dubai?', 'At least AED 4,000 a month. Parents are first-degree relatives, which is the lowest salary band. Brothers, sisters and other relatives need AED 8,000, and friends AED 15,000.'],
  ['How long does a parents visit visa take?', 'GDRFA Dubai says most applications are processed within 48 hours, if all documents are in order.'],
  ['Can I sponsor both my mother and father together?', 'Yes, but each parent needs a separate application and pays a separate fee, insurance and deposit.'],
  ['Is the AED 1,000 deposit refundable?', 'Yes. The deposit is refunded after your parent leaves the UAE within the visa period. The AED 20 and AED 40 deposit charges are not refunded.'],
  ['Can my parents stay longer than 90 days?', 'The visit can be extended from inside the UAE, subject to approval, up to a total of 120 days a year. For a longer stay, look at a residence visa for parents.'],
  ['I live in Sharjah but work in Dubai. Where do I apply?', 'It depends on where your residence visa was issued, not where you work. A visa issued in Dubai means GDRFA Dubai; a visa issued in another emirate means ICP.'],
])}

${sourceList([
  ['https://www.gdrfad.gov.ae/en/node/13890', 'GDRFA Dubai: visit visa for a relative or friend, single entry (conditions, documents, fees)'],
  ['https://www.gdrfad.gov.ae/en/node/13891', 'GDRFA Dubai: multi-entry visa for a relative or friend (fees, AED 2,000 guarantee)'],
  ['https://gulfnews.com/business/tourism/gdrfa-clarifies-visit-visa-rules-for-relatives-and-friends-1.500610820', 'Gulf News: GDRFA clarifies salary bands, entry within 60 days and 120-day limit (July 2026)'],
  ['https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-210.html', 'KPMG: GDRFA visit visa rules for relatives and friends (2026)'],
  ['https://icp.gov.ae', 'ICP: residents of emirates other than Dubai'],
  ['https://www.mofa.gov.ae/missions/islamabad/services/services-for-individuals/attestation-information', 'UAE Embassy Islamabad: Pakistani documents need Pakistan MOFA attestation first; digital attestation'],
  ['https://www.mofa.gov.ae/en/missions/islamabad/services/digital-attestation', 'UAE Embassy Islamabad: digital attestation steps (certified by the Embassy and UAE MOFA)'],
  ['https://www.mofa.gov.ae/missions/islamabad/services/visas', 'UAE Embassy Islamabad: NADRA birth certificate needs prior Pakistan MOFA attestation, with CNIC and passport copies'],
  ['https://mofa.gov.pk/abu-dhabi-attestation', 'Ministry of Foreign Affairs, Pakistan: attestation offices in Islamabad, Karachi, Lahore, Peshawar and Quetta'],
])}`,
  },

  // ------------------------------------------------------------------ Check a UAE job offer is real
  {
    slug: 'how-to-check-uae-job-offer-is-real',
    date: '2026-12-16T18:30:00',
    title: 'How to Check a UAE Job Offer Is Real Before You Pay Anyone',
    seoTitle: 'How to Check a UAE Job Offer Is Real (2026 Guide)',
    description:
      'A real UAE job offer is a MOHRE offer letter you can verify online, and the employer pays all costs. 5 checks, red flags and where to report a scam.',
    focus: 'how to check a uae job offer is genuine',
    category: { name: 'Jobs', slug: 'jobs', path: '/category/jobs/' },
    image: { url: '/images/uae-jobs-safety-helmets.jpg', alt: 'Safety helmets on a UAE work site', width: 1200, height: 730 },
    html: `
<p><strong>Short answer:</strong> a genuine UAE job offer comes on an official offer letter from the Ministry of Human Resources and Emiratisation (MOHRE). The letter carries a serial number and barcode, and you can check it on the MOHRE website, in the MOHRE app or by calling 600 590000. A real employer pays all recruitment and visa costs: in the UAE it is illegal to charge a job seeker recruitment fees. If someone asks you for money before you can check the offer with MOHRE, treat it as a scam.</p>

<h2>Rule one: a real UAE job does not cost you money</h2>
<p>The UAE Labour Law (Federal Decree-Law No. 33 of 2021, Article 6) says that an employer may not charge a worker recruitment or employment costs, directly or indirectly. The UAE Government portal says it plainly: charging recruitment fees to job seekers is illegal in the UAE.</p>
<p>So the employer pays for:</p>
<ul>
<li>the work permit and the visa</li>
<li>the medical test and the Emirates ID</li>
<li>recruitment agency fees</li>
</ul>
<p>Dubai Police and MOHRE repeat the same warning in every scam alert: never pay to get a job, and never share bank details or one-time passwords (OTPs) with a "recruiter".</p>
<p>The common scam demands are a "visa fee", a "processing fee", a "training fee", a "medical fee" or a "security deposit", usually paid by bank transfer, a mobile wallet or cash to an agent.</p>

<h2>How do you check a UAE job offer before you accept it?</h2>

<h3>1. Ask for the MOHRE offer letter</h3>
<p>Every legal job in the UAE private sector starts with an offer letter issued through MOHRE's system and signed by the employer's authorised manager. It sets out the job title, salary, benefits and contract length. A PDF made in Word, a WhatsApp message or a letter on company letterhead is <em>not</em> a MOHRE offer.</p>

<h3>2. Verify the offer with MOHRE</h3>
<p>MOHRE says that approved job offers carry a unique serial number and barcode, which you can check:</p>
<ul>
<li><strong>Online:</strong> MOHRE's enquiry services (inquiry.mohre.gov.ae), using the "Enquiry for Job Offer" or offer inquiry service. You enter the transaction number printed on the offer, with your passport number, nationality and date of birth. A registered offer opens as a document you can compare with the one you were sent.</li>
<li><strong>In the MOHRE app.</strong></li>
<li><strong>By phone:</strong> 600 590000 inside the UAE. From abroad, MOHRE lists +971 6 802 7666 and ask@mohre.gov.ae.</li>
</ul>
<p>If the number does not match, the job title or salary is different, or nothing is found, do not pay and do not send more documents.</p>

<h3>3. Check the order of steps</h3>
<p>The legal order is fixed:</p>
<ol>
<li>You receive and sign the MOHRE offer letter.</li>
<li>The employer gets a work permit from MOHRE.</li>
<li>The employer applies for your entry permit (employment visa).</li>
<li>You travel. In the UAE you do a medical test, get an Emirates ID and sign the final contract.</li>
</ol>
<p>A "visa" that arrives before you have signed any offer registered with MOHRE is out of order and very likely fake.</p>

<h3>4. Check that the company is real</h3>
<ul>
<li>Find the company's own website and careers page, and contact it through the phone number or email listed there, not the number in the job ad.</li>
<li>Be careful with gmail.com or yahoo.com addresses and WhatsApp-only "HR managers". Scammers often borrow the name and logo of a well-known Dubai company.</li>
<li>Check the trade licence through official UAE business registers, such as the National Economic Register or the licensing authority of the emirate.</li>
</ul>

<h3>5. If you are in Pakistan, check the recruiter too</h3>
<p>If an agent in Pakistan is recruiting you, make sure they are a licensed Overseas Employment Promoter (OEP):</p>
<ul>
<li>Ask for the promoter's full name and licence number, and check them on the Bureau of Emigration and Overseas Employment (BE&amp;OE) website, which lists licensed OEPs.</li>
<li>BE&amp;OE says every private overseas job advert must be placed by a licensed OEP with the Protector of Emigrants' permission. The advert must carry a permission or tracking number that identifies the employer, country, job, salary and number of vacancies.</li>
<li>Trade test centres are not recruitment agencies. BE&amp;OE says they cannot offer jobs or visas abroad.</li>
<li>Before you leave Pakistan on a work visa, you must register with the Protector of Emigrants, either through a licensed OEP or through BE&amp;OE's online registration for direct emigrants.</li>
</ul>

<h2>Red flags at a glance</h2>
<table>
<thead><tr><th>Red flag</th><th>What a real offer looks like</th></tr></thead>
<tbody>
<tr><td>You are asked to pay a visa, processing, training or medical fee</td><td>The employer pays every recruitment and visa cost</td></tr>
<tr><td>An offer arrives without an application or interview</td><td>There is a clear recruitment process with an interview</td></tr>
<tr><td>A very high salary for little or no experience ("work from home", "no experience needed")</td><td>The salary matches the job and the market</td></tr>
<tr><td>The offer is a PDF or a message with no MOHRE transaction number</td><td>A MOHRE offer letter with a serial number and barcode you can verify</td></tr>
<tr><td>Contact only by WhatsApp or a free email address</td><td>A company email and phone number listed on its own website</td></tr>
<tr><td>Pressure to pay or decide "today"</td><td>Time to read, check and sign</td></tr>
<tr><td>You are asked for bank details, OTPs or your passport original</td><td>Copies of your documents only; your passport stays with you</td></tr>
</tbody>
</table>

<h2>What does a genuine MOHRE offer letter contain?</h2>
<p>Read the offer carefully before you sign. A real MOHRE offer letter shows:</p>
<ul>
<li>the employer's name and MOHRE establishment number</li>
<li>your name, nationality and passport number</li>
<li>the job title</li>
<li>the basic salary and allowances, such as housing and transport</li>
<li>working hours, annual leave and the contract length</li>
<li>the transaction number, serial number and barcode used to verify it</li>
</ul>
<p>The final employment contract you sign in the UAE must match the offer. If the salary or job title is lower than you were promised, do not sign. Contact MOHRE first.</p>

<h2>The scams most often reported in 2026</h2>
<ul>
<li><strong>"Part-time tasks" for easy money:</strong> you are paid small amounts to like videos or write reviews, then asked to "invest" or pay to unlock earnings. Dubai Police have warned about these schemes repeatedly in 2026.</li>
<li><strong>Fake offers using real company names:</strong> scammers copy the logo of a well-known Dubai company or government body, send a convincing PDF, and ask for a "visa fee".</li>
<li><strong>Agents promising a "guaranteed visa":</strong> someone takes money in Pakistan for a job and visa that do not exist, or for a visit visa sold as a work visa. No genuine recruiter can guarantee a visa.</li>
<li><strong>Visit visa "to find work":</strong> you are told to come on a visit visa and the employer will "change it later". You cannot legally work in the UAE on a visit visa, and you may lose the money you paid.</li>
</ul>

<h2>Signing your contract and starting work in the UAE</h2>
<ul>
<li>Keep your passport. In the UAE, employers are not allowed to confiscate workers' passports.</li>
<li>Your salary must be paid through the Wage Protection System (WPS), into a bank account or approved wallet in your name.</li>
<li>Within your first weeks, check your work permit with MOHRE's enquiry service, using the numbers on your contract.</li>
<li>If you have a problem with your employer, you can file a labour complaint with MOHRE. For claims under AED 100,000, workers do not pay court fees.</li>
</ul>

<h2>Where can you find real UAE jobs?</h2>
<p>Apply through a company's own careers page, well-known job boards, or a licensed recruitment agency. TheJobSeek, a jobs news site, keeps a list of <a href="https://thejobseek.com/jobs/uae/">current UAE job announcements</a>, each linked to its source and, where one exists, the official application page. Whatever the source, run the five checks above before you share documents or pay anything.</p>

<h2>Already paid or shared your details? Do this now</h2>
<ol>
<li><strong>Stop.</strong> Do not send more money or documents, and stop replying to the "recruiter".</li>
<li><strong>Collect evidence:</strong> screenshots of messages and ads, the offer letter, phone numbers, email addresses and payment receipts.</li>
<li><strong>Call your bank</strong> straight away if you paid by card or transfer, or if you shared an OTP.</li>
<li><strong>Report it in the UAE:</strong> Dubai Police's eCrime platform (ecrimehub.gov.ae) or 901, or the police in your emirate. You can also contact MOHRE on 600 590000.</li>
<li><strong>Report it in Pakistan:</strong> BE&amp;OE advises job seekers to complain to the Federal Investigation Agency (FIA) about fraudulent recruiters. You can also complain to BE&amp;OE about a licensed OEP.</li>
</ol>

<h2>How Efficient Group of Companies fits in</h2>
<p>We provide <a href="/manpower-supplier-in-uae/">manpower recruitment and supply</a> and <a href="/recruitment-services/">recruitment services</a> for employers in the UAE, and we handle work permits and visas through MOHRE and the immigration authorities.</p>
<p>Under UAE law, recruitment costs are the employer's to pay. If anyone, including someone using our name, asks you to pay for a UAE job, check the offer with MOHRE first.</p>

${faq([
  ['How can I check if my UAE job offer letter is genuine?', 'Use the transaction number on the offer letter with MOHRE’s job offer enquiry (inquiry.mohre.gov.ae or the MOHRE app), or call 600 590000. A genuine offer is registered with MOHRE and matches the job title and salary you were given.'],
  ['Is it legal for a UAE employer or agent to charge me a visa fee?', 'No. The UAE Labour Law says employers may not charge workers recruitment or employment costs, directly or indirectly, and the UAE Government states that charging recruitment fees to job seekers is illegal.'],
  ['I received a UAE visa but never signed an offer letter. Is it real?', 'Be very careful. The legal order is offer letter, then work permit, then entry permit. A visa that comes before a MOHRE-registered offer is out of order and very likely fake.'],
  ['How do I check a recruitment agent in Pakistan?', 'Ask for the Overseas Employment Promoter’s name and licence number and check them on the Bureau of Emigration and Overseas Employment website. Job adverts must carry a Protector of Emigrants permission number.'],
  ['Where do I report a fake UAE job offer?', 'In Dubai, on the Dubai Police eCrime platform or by calling 901. In Pakistan, with the FIA, as BE&OE advises.'],
])}

${sourceList([
  ['https://u.ae/en/information-and-services/jobs/employment-in-the-private-sector/labour-rights', 'UAE Government portal: recruitment fees illegal, no passport confiscation, no court fees under AED 100,000'],
  ['https://gulfnews.com/living-in-uae/ask-us/who-pays-for-the-visa-and-other-employment-related-costs-find-out-1.1640168281598', 'Gulf News: Article 6 of the Labour Law, employers may not charge recruitment costs'],
  ['https://www.khaleejtimes.com/jobs/uae-warn-fake-offers-recruitment-scams', 'Khaleej Times: MOHRE warning, offers carry a serial number and barcode (August 2026)'],
  ['https://www.thenationalnews.com/news/uae/2026/08/25/dubai-police-fake-visa-job-offer-warning/', 'The National: Dubai Police warning, verify offers with MOHRE (August 2026)'],
  ['https://www.wam.ae/en/article/c2wkfqw-dubai-police-warn-jobseekers-against-fake-part', 'WAM: report fake job offers on Dubai Police eCrime or 901'],
  ['https://propakistani.pk/2026/09/28/beoe-warns-citizens-against-fraudulent-overseas-job-offers/', 'ProPakistani: BE&OE advisory on licensed OEPs, permission numbers and the FIA (September 2026)'],
  ['https://beoe.gov.pk', 'Bureau of Emigration and Overseas Employment, Pakistan'],
])}`,
  },
];
