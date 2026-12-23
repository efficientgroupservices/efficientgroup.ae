// Old WordPress text, cleaned and corrected on 23 December 2026 (63 short pages).
// What changed: broken sentences, contradictions ("no need for original passport" next to "original passport"), theme filler and
// unsupported claims are gone, and facts that had become wrong were corrected from official pages opened that day:
//   Schengen: consilium.europa.eu "The Schengen area explained" (29 countries); home-affairs.ec.europa.eu news of 3 Jan 2025 (Bulgaria,
//     Romania) and 1 Dec 2026 (Cyprus: ready, not yet a member).
//   Kenya: etakenya.go.ke. Hong Kong: immd.gov.hk visit visa. USA: travel.state.gov visitor visa. Thailand: Royal Thai Embassy Abu Dhabi.
//   Japan: mofa.go.jp JAPAN eVISA and the Consulate-General in Dubai. South Korea: Consulate General in Dubai. Sri Lanka: eta.gov.lk.
//   Turkey: mfa.gov.tr. Oman: fm.gov.om. Bahrain: bahrain.bh. Taiwan: boca.gov.tw. Armenia: kuwait.mfa.am (1 Jan 2026).
//   Ejari, VAT and licence facts: the long pages and posts of 16-20 December 2026, which list their own sources.
// The document lists are this company's own checklists, not the authority's list. The pages say so.
// These are SHORT texts: each page stays in content/page-queue.md until its 2,500-word version exists in ./long-pages/.
import { sources } from './long-pages/faq';

type Section = { h: string; p?: string; list?: string[]; note?: string; html?: string };
type Page = { lead: string; sections: Section[]; reviewed: string };
const reviewed = '2026-12-23';

type Visa = {
  lead: string;
  /** Checked official facts, each with its link in `src`. */
  facts?: string[];
  docs: string[] | { h: string; list: string[] }[];
  family?: boolean;
  options?: string[];
  note?: string;
  src?: [string, string][];
};

const PHOTO = 'Passport-size photo with a white background (we can take it at our office)';
const TRADE = 'Trade licence copy with your name on it, if you own or part-own a business';
const FAMILY = [
  'Married couples travelling together: marriage certificate, with an English translation',
  'Travelling with children: birth certificate of each child, with an English translation',
];

const visa = (name: string, v: Visa): Page => {
  const groups = typeof v.docs[0] === 'string' ? [{ h: `Which documents do I need for the ${name}?`, list: v.docs as string[] }] : (v.docs as { h: string; list: string[] }[]);
  return {
    reviewed,
    lead: v.lead,
    sections: [
      ...(v.facts ? [{ h: `${name}: what the official rules say`, list: v.facts }] : []),
      ...groups.map((g, i) => ({
        h: g.h,
        list: v.family && i === groups.length - 1 ? [...g.list, ...FAMILY] : g.list,
        note: i === groups.length - 1 ? 'This is our starting checklist. We confirm the final list for your passport before you pay.' : undefined,
      })),
      ...(v.options ? [{ h: `Types of ${name}`, list: v.options }] : []),
      {
        h: `How we help with the ${name}`,
        p: v.note ?? `Send us your passport and UAE visa copies by WhatsApp or email. We confirm the ${name} rules and official fee, prepare your forms and tell you when originals are needed. The authorities make the decision.`,
      },
      ...(v.src ? [{ h: 'Official sources', html: sources(v.src) }] : []),
    ],
  };
};

const SCHENGEN_SRC: [string, string] = ['https://www.consilium.europa.eu/en/policies/schengen-area/', 'Council of the EU: The Schengen area explained'];
const BG_RO_SRC: [string, string] = ['https://home-affairs.ec.europa.eu/news/bulgaria-and-romania-join-schengen-area-2025-01-03_en', 'European Commission: Bulgaria and Romania join the Schengen area'];

export const refreshedVisaPages: Record<string, Page> = {
  // Europe
  '/schengen-visa/': visa('Schengen visa', {
    lead: 'A Schengen visa lets you visit 29 European countries on one short-stay visa, for up to 90 days in any 180-day period. UAE residents apply to the country that is the main destination of the trip. We prepare your documents, forms and appointment from Dubai.',
    facts: [
      'The Schengen area has 29 countries: 25 members of the European Union plus Iceland, Liechtenstein, Norway and Switzerland.',
      'EU members in the area: Austria, Belgium, Bulgaria, Croatia, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden.',
      'Bulgaria and Romania have been full members since 1 January 2025.',
      'Cyprus was not yet a member in December 2026: the European Commission said on 1 December 2026 that it is ready to join, and a decision by the EU countries is still needed.',
      'Ireland and the United Kingdom are not part of the Schengen area and have their own visas.',
    ],
    docs: ['Passport valid for at least three months after you leave the Schengen area; six months is safer', 'UAE residence visa valid for at least three months after your return', 'Bank statement with bank stamp for the last three or six months, depending on the country', PHOTO, 'No-objection letter from your employer or sponsor', TRADE, 'Travel medical insurance, flight and hotel bookings, and a cover letter with your travel plan'],
    family: true,
    note: 'Tell us which countries you will visit and for how many nights. We confirm where you must apply, check your bank statement and employer letter, write the cover letter, complete the online form, help with bookings and guide you through the appointment. The consulate of the country you apply to makes the decision.',
    src: [SCHENGEN_SRC, BG_RO_SRC, ['https://home-affairs.ec.europa.eu/news/commission-concludes-cyprus-ready-fully-integrate-schengen-area-2026-12-01_en', 'European Commission, 1 December 2026: Cyprus and the Schengen area'], ['https://www.consilium.europa.eu/en/infographics/schengen-visa/', 'Council of the EU: The Schengen visa']],
  }),
  '/croatia-visa/': visa('Croatia visa', {
    lead: 'Croatia is part of the Schengen area, so UAE residents who need a visa for a short visit apply for a Schengen visa at the Croatian mission when Croatia is the main destination. That visa is good for the whole Schengen area.',
    facts: ['Croatia is one of the 25 EU members in the 29-country Schengen area.', 'A short stay is up to 90 days in any 180-day period, counted across all Schengen countries together.', 'If you will spend more time in another Schengen country, you apply to that country instead. See our <a href="/schengen-visa/">Schengen visa</a> page.'],
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last three months, with bank stamp', PHOTO, 'No-objection letter from your employer', TRADE],
    family: true,
    src: [SCHENGEN_SRC],
  }),
  '/bulgaria-visa/': visa('Bulgaria visa', {
    lead: 'Bulgaria has been a full member of the Schengen area since 1 January 2025. UAE residents who need a visa for a short visit apply for a Schengen visa at the Bulgarian mission when Bulgaria is the main destination.',
    facts: ['Before 2025 Bulgaria issued its own short-stay national visa. Older guides that describe it are out of date.', 'A short stay is up to 90 days in any 180-day period across the whole Schengen area.', 'Working in Bulgaria needs a different application: see <a href="/bulgaria-work-permit/">Bulgaria work permit</a>.'],
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last three months, with bank stamp', PHOTO, 'No-objection letter from your employer', TRADE],
    family: true,
    src: [BG_RO_SRC, SCHENGEN_SRC],
  }),
  '/romania-visa/': visa('Romania visa', {
    lead: 'Romania has been a full member of the Schengen area since 1 January 2025, so a short visit from the UAE needs a Schengen visa from the Romanian mission when Romania is the main destination of your trip.',
    facts: ['Land border checks between Romania and the other Schengen countries were lifted on 1 January 2025. Air and sea checks ended on 31 March 2024.', 'A short stay is up to 90 days in any 180-day period across the whole Schengen area.', 'A job in Romania needs a long-stay work visa instead: see <a href="/romania-work-permit/">Romania work permit</a>.'],
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least four months', 'Personal bank statement for the last three months', PHOTO, 'No-objection letter from your employer', 'Polio vaccination certificate, if the mission asks for it', TRADE],
    family: true,
    src: [BG_RO_SRC, SCHENGEN_SRC],
  }),
  '/cyprus-visa/': visa('Cyprus visa', {
    lead: 'Cyprus is in the European Union but was not yet part of the Schengen area in December 2026, so check which visa you need before you apply. We confirm this for your passport and prepare the application from Dubai.',
    facts: ['On 1 December 2026 the European Commission concluded that Cyprus is ready to join the Schengen area. The EU countries still have to take the final decision.', 'Until that date is set, border checks with Cyprus remain. The rules may change during 2027, so ask us for the position on the day you apply.'],
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last three months, with bank stamp', PHOTO, 'No-objection letter from your employer', TRADE],
    family: true,
    src: [['https://home-affairs.ec.europa.eu/news/commission-concludes-cyprus-ready-fully-integrate-schengen-area-2026-12-01_en', 'European Commission, 1 December 2026: Cyprus and the Schengen area'], SCHENGEN_SRC],
  }),
  '/united-kingdom-visa/': visa('UK visa', {
    lead: 'UAE residents who need a visa to visit the United Kingdom apply online for a UK visit visa and then attend an appointment. We review your bank statement, employer letter and travel history with you before you submit the form.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Personal bank statement for the last six months', 'No-objection letter from your employer, or proof that you own your business', TRADE, PHOTO],
    family: true,
    note: 'We tell you which documents support your visit, complete the online form with you, help with travel and hotel bookings, schedule the appointment and go through common interview questions. UK Visas and Immigration makes the decision. For a job in the UK, see our <a href="/uk-work-permit/">UK work permit</a> page.',
  }),
  '/ireland-visa/': visa('Ireland visa', {
    lead: 'Ireland is not part of the Schengen area, so a Schengen visa does not cover it. UAE residents who need a visa apply for an Irish short-stay visa of up to 90 days, for one or several visits.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'Original bank statement for the last six months', 'Payslips for the last three months', 'No-objection letter from your employer, or proof that you own your business', 'Two passport-size photos with a white background (we can take them at our office)', 'Cover letter explaining the purpose of your trip'],
    family: true,
    options: ['Short-stay visit visa, single entry', 'Short-stay visit visa, multiple entry'],
    src: [SCHENGEN_SRC],
  }),
  '/albania-visa/': visa('Albania visa', {
    lead: 'Travelling to Albania from the UAE? Some passport holders and some holders of other visas can enter without an Albanian visa, and others apply online for an e-visa before the trip. We check which applies to you first.',
    docs: ['Passport valid for at least six months longer than the visa you ask for', 'UAE residence visa valid for at least three months', PHOTO, 'Bank statement for the last twelve months, with bank stamp', 'No-objection letter from your employer or sponsor'],
  }),
  '/turkey-visa/': visa('Turkey visa', {
    lead: 'Whether you need a visa for Turkey (Türkiye) depends on your passport, not on your UAE residence. Some travellers enter without a visa, some can buy an e-Visa online, and others apply for a sticker visa with full documents.',
    facts: ['According to the Turkish Ministry of Foreign Affairs, the e-Visa is only for tourism or commerce.', 'Citizens of several countries, including India, Pakistan and Bangladesh, can use the e-Visa if they hold a valid visa or residence permit from a Schengen country, the USA, the UK or Ireland and meet the other conditions. It is a single-entry visa for one month.', 'Your passport must be valid for at least 60 days beyond your permitted stay.'],
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least six months, and Emirates ID copy', 'Personal bank statement for the last three months', 'No-objection letter from your employer, or proof that you own your business', TRADE, 'Two photos, 5 x 6 cm, with a white background (we can take them at our office)', 'Tenancy contract or other proof of address in the UAE'],
    family: true,
    src: [['https://mfa.gov.tr/visa-information-for-foreigners.en.mfa', 'Turkish Ministry of Foreign Affairs: Visa information for foreigners']],
  }),
  // Americas
  '/usa-visa/': visa('USA visa', {
    lead: 'A trip to the United States for tourism, family or business normally needs a visitor (B1/B2) visa. You complete form DS-160 online, pay the application fee and attend an interview at the US mission in the UAE. We help you prepare each step.',
    facts: ['The application fee for a visitor visa is USD 185 and is not refunded, according to the US Department of State.', 'An interview is generally required, with limited exceptions, and you should book it in the country where you live.', 'Your passport must be valid for at least six months beyond your stay in the United States.', 'The US Department of State does not publish a minimum bank balance. The officer may ask for evidence of the purpose of your trip, your intention to leave the United States and your ability to pay the costs.'],
    docs: ['Passport valid for at least six months beyond your stay', 'DS-160 confirmation page', 'Receipt of the visa fee', 'Photo that meets the US photo rules (we can take it at our office)', 'Bank statements for the last six months, to show how you will pay for the trip', 'No-objection letter from your employer', 'Previous visas and travel history, if you have them'],
    note: 'We create your account with you, complete form DS-160, explain the fee payment and the passport return, book the interview and prepare you for the questions. Please answer every question truthfully: the consular officer decides, and no agency can influence the interview.',
    src: [['https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html', 'US Department of State: Visitor visa']],
  }),
  '/canada-visa/': visa('Canada visa', {
    lead: 'UAE residents who need a visa to visit Canada apply online for a visitor visa and then give their biometrics. Your travel history, funds and ties to the UAE matter most, so we review them with you before you apply.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least four months', 'No-objection letter from your employer (we have a template)', 'Original bank statement for the last six months, with bank stamp', 'Two recent passport-size photos with a white background (we can take them at our office)', 'Copies of previous visas, to show your travel history', TRADE],
    note: 'We tell you which documents support your visit, write the cover letter, complete the online application, help with bookings and check the file before you submit it. The Canadian authorities make the decision. For a job in Canada, see our <a href="/canada-work-permit/">Canada work permit</a> page.',
  }),
  '/mexico-visa/': visa('Mexico visa', {
    lead: 'Planning a trip to Mexico from the UAE? Some travellers do not need a Mexican visa, for example because of their passport or a valid visa for another country. We check this first and prepare the consulate application if you need one.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months; six is safer', 'Original bank statement for the last three to six months, with bank stamp', PHOTO, 'No-objection letter from your employer or sponsor'],
  }),
  '/brazil-visa/': visa('Brazil visa', {
    lead: 'UAE residents who need a visa for Brazil apply for a visit visa through the Brazilian mission. We check whether your passport needs one, then prepare the form, photos and supporting letters.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'No-objection letter from your employer, addressed to the Embassy of Brazil in Abu Dhabi (we have a template)', 'Original bank statement for the last three months, with bank stamp', 'Emirates ID copy', 'Two recent passport-size photos with a white background (we can take them at our office)'],
    note: 'Send us your passport and UAE visa copies by WhatsApp or email. We confirm the documents and the official fee, prepare the form and can arrange pick-up and delivery of your documents in the UAE. The length of stay and validity are decided by the consulate.',
  }),
  '/venezuela-visa/': visa('Venezuela visa', {
    lead: 'If your passport needs a visa for Venezuela, the application is prepared before you travel. Consular services and entry rules can change at short notice, so we confirm the current procedure before you pay for anything.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'No-objection letter from your employer or sponsor', 'Emirates ID copy', 'Two recent passport-size photos with a white background (we can take them at our office)'],
    note: 'We confirm the current procedure for your passport, prepare the forms and letters and check the file before it is submitted. Please read your own government\'s travel advice for Venezuela before you book flights.',
  }),
  // Asia and Pacific
  '/australia-visa/': visa('Australia visa', {
    lead: 'UAE residents who want to visit Australia apply for a visitor visa online. We prepare the online application for tourism or business visits and check that your documents support each other.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last six months, with bank stamp', 'No-objection letter from your employer or sponsor', PHOTO],
    options: ['Visit for tourism or family', 'Visit for business'],
    note: 'We tell you what to prepare, complete the online application, help with the fee payment and the biometrics appointment, and can help with flight and hotel bookings. The Australian authorities make the decision.',
  }),
  '/new-zealand-visa/': visa('New Zealand visa', {
    lead: 'New Zealand asks many UAE residents for a visitor visa, which is applied for online. We prepare the application for tourism or business and make sure your funds, leave letter and travel plan match.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last six months, with bank stamp', 'No-objection letter from your employer or sponsor', PHOTO],
    options: ['Visit for tourism or family', 'Visit for business'],
    note: 'We confirm whether your passport needs a visa, complete the online application, help with the official fee and appointment, and can help with travel bookings. Immigration New Zealand makes the decision.',
  }),
  '/japan-visa/': visa('Japan visa', {
    lead: 'UAE residents who need a visa for Japan apply through the Japan visa application centre run by VFS Global in Dubai, or at the Embassy in Abu Dhabi, depending on the emirate they live in. We prepare your documents and guide you to the right channel.',
    facts: ['Residents of Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah apply through VFS Global at Wafi Mall in Dubai, according to the Consulate-General of Japan. The consulate itself has not taken ordinary applications since 1 August 2024.', 'Residents of Abu Dhabi and Al Ain apply through the Embassy of Japan in Abu Dhabi.', 'Your UAE residence visa must still be valid when you return from Japan.', 'The JAPAN eVISA is for single-entry tourism of up to 90 days. For the UAE, Japan\'s foreign ministry says it is applied for through an accredited agency, not directly.'],
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least three months, and valid on your return date', 'Bank statement for the last three months', 'No-objection letter from your employer or sponsor (we have a template)', PHOTO],
    src: [['https://www.dubai.uae.emb-japan.go.jp/itpr_en/visa_e.html', 'Consulate-General of Japan in Dubai: Visa for Japan'], ['https://www.mofa.go.jp/j_info/visit/visa/visaonline.html', 'Ministry of Foreign Affairs of Japan: JAPAN eVISA']],
  }),
  '/china-visa/': visa('China visa', {
    lead: 'China has widened visa-free entry for some passports in recent years, while other UAE residents still need a visa from the Chinese mission. We check your passport first and prepare the visa file if you need one.',
    docs: ['Passport valid for more than six months', 'UAE residence visa valid for at least three months', PHOTO, 'No-objection letter from your sponsor, addressed to the Consulate of the People\'s Republic of China in Dubai', 'Copy of your company\'s valid UAE trade licence', 'Emirates ID copy, front and back'],
    options: ['Single entry', 'Double entry', 'Multiple entry, usually for people who have visited China several times'],
    note: 'We confirm which entry type fits your travel history, prepare the form and letters, and guide you through the submission. The consulate decides the number of entries, the validity and the length of stay.',
  }),
  '/south-korea-visa/': visa('South Korea visa', {
    lead: 'The Korean Consulate General in Dubai accepts tourist (C-3-9) visa applications from UAE residents by appointment only. The rules on the bank statement and the residence visa are strict, so we check your file line by line before the appointment.',
    facts: ['Your UAE residence visa must be valid for at least six months from the application date, with no exception.', 'The bank statement covers the last three months, is an original with the bank stamp and must be issued within the last two weeks. Online statements are not accepted.', 'Residents with an Abu Dhabi or Al Ain visa apply at the Embassy in Abu Dhabi.', 'The consulate gives a processing time of 7 calendar days and says there is no urgent visa. Your original passport is kept during that time.', 'After a refusal you must wait three months before applying again.', 'For some passports the consulate also asks for proof of two years of continuous UAE residence.'],
    docs: ['Printed visa form and a passport valid for six months from the travel date', 'UAE residence visa copy and Emirates ID', 'No-objection letter from your sponsor', 'Original bank statement for the last three months, stamped and less than two weeks old', 'Daily travel plan', 'Hotel booking and return flight', PHOTO],
    note: 'We check whether you need a visa, prepare the form, the employer letter and the travel plan, and guide you through the online appointment booking. Documents must be in English or Korean, so tell us early if you need a translation.',
    src: [['https://overseas.mofa.go.kr/ae-dubai-en/brd/m_24986/view.do?seq=737913&page=1', 'Korean Consulate General in Dubai: Documents for a tourist visa (C-3-9)'], ['https://overseas.mofa.go.kr/ae-dubai-en/wpge/m_10738/contents.do', 'Korean Consulate General in Dubai: Visa procedure']],
  }),
  '/singapore-visa/': visa('Singapore visa', {
    lead: 'Many passport holders enter Singapore without a visa. Travellers who need one submit Form 14A with their photo, passport copy and travel bookings, and receive an electronic visa if it is approved.',
    docs: ['Form 14A, completed and signed', 'Recent colour photo against a plain white background, taken within the last three months. Avoid white clothes, which disappear against the background', 'Passport valid for more than six months on arrival in Singapore', 'Copies of the passport data page, any renewal or observation page, and the UAE residence visa', 'Flight and hotel reservations', 'Salary certificate showing your annual income, joining date and job title'],
  }),
  '/malaysia-visa/': visa('Malaysia visa', {
    lead: 'Malaysia applies different entry rules to different passports: some travellers enter without a visa, and others need an approved visa before they fly. We check your passport and prepare the application if you need one.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa copy, valid for at least six months', 'No-objection letter from your employer', 'Original bank statement for the last three months', PHOTO, 'Flight and hotel bookings'],
  }),
  '/hong-kong-visa/': visa('Hong Kong visa', {
    lead: 'Travellers who need a visa for Hong Kong apply to the Hong Kong Immigration Department for a visit visa. It normally takes four weeks after all documents are received, so start early.',
    facts: ['The application form is ID 1003A. A sponsor in Hong Kong, if you have one, completes ID 1003B.', 'The Immigration Department asks for a recent photo, a passport copy, proof of your financial standing such as bank statements, your flight plan and proof of the purpose of your visit.', 'It states that a visit visa application normally takes four weeks after all the required documents have been received.', 'The older demand for COVID-19 vaccination is not on the department\'s current visit visa page.'],
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least three months', 'Bank statement for the last three months', 'No-objection letter from your employer, addressed to the Hong Kong Immigration Department (we have a template)', 'Two recent passport-size photos with a white background (we can take them at our office)', 'Flight plan, and copies of visas for other countries if you have them'],
    src: [['https://www.immd.gov.hk/eng/services/visas/visit_transit.html', 'Hong Kong Immigration Department: Visit and transit visas']],
  }),
  '/taiwan-visa/': visa('Taiwan visa', {
    lead: 'Taiwan offers visa-free entry, an online eVisa or a visitor visa, depending on your passport. Eligibility follows your nationality, not your UAE residence, so we check that first.',
    facts: ['Taiwan\'s Bureau of Consular Affairs publishes the list of passports that can use the eVisa. It includes UAE passports, and some countries have extra conditions.', 'The eVisa fee is paid online by credit card only.'],
    docs: ['Passport valid for at least six months from the date you enter Taiwan', 'UAE residence visa copy, valid for at least three months', 'Two recent passport-size photos', 'Bank statements for the last six months', 'No-objection letter from your employer (we have a template)', 'Flight and hotel bookings'],
    src: [['https://www.boca.gov.tw/cp-181-8051-69fbd-2.html', 'Taiwan Bureau of Consular Affairs: Who is eligible for an eVisa?']],
  }),
  '/indonesia-visa/': visa('Indonesia visa', {
    lead: 'For a holiday in Bali or Jakarta, many travellers can use a visa on arrival or an online visa, while some passports need an approved visa before the flight. We tell you which one applies and prepare the documents.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'Two passport-size photos with a white background (we can take them at our office)', 'No-objection letter from your employer with your salary and job title (we have a sample)', 'Original bank statement for the last three months', 'Return flight and hotel booking'],
    note: 'Send us your passport and UAE visa copies by WhatsApp or email. We confirm the visa type and the official fee, prepare the application, and can arrange pick-up and delivery of your documents in the UAE. The Indonesian immigration authorities make the decision.',
  }),
  '/thailand-visa/': visa('Thailand visa', {
    lead: 'Since 1 January 2025, foreign residents of the UAE who need a visa for Thailand apply only online, on the official Thai e-Visa website. The embassy in Abu Dhabi and the consulate in Dubai no longer take visa applications in person.',
    facts: ['The only official platform is thaievisa.go.th, according to the Royal Thai Embassy in Abu Dhabi.', 'The embassy gives a processing time of 3 to 10 working days, not counting the day of submission and payment.', 'Some passports can enter without a visa or with a visa on arrival, so check your passport first.'],
    docs: ['Passport valid for at least six months from the day you enter Thailand', 'Photo', 'Proof of UAE residence: a valid residence visa or Emirates ID', 'Confirmed return ticket', 'Proof of accommodation in Thailand', 'Bank statement for the last three months and a letter from your employer, which we recommend having ready'],
    options: ['Tourist visa, single entry', 'Tourist visa, multiple entry'],
    src: [['https://abudhabi.thaiembassy.org/en/page/24570-thai-e-visa', 'Royal Thai Embassy, Abu Dhabi: Thai e-Visa'], ['https://abudhabi.thaiembassy.org/en/content/launch-of-the-new-online-thai-e-visa-for-uae-resid', 'Royal Thai Embassy, Abu Dhabi: Online e-Visa for UAE residents']],
  }),
  '/cambodia-visa/': visa('Cambodia visa', {
    lead: 'Most visitors to Cambodia need a visa, and tourists can usually apply online for an e-visa before they travel. We complete the application for you from copies of your documents.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa copy, valid for at least three months', PHOTO],
    options: ['Tourist e-visa for a stay of up to 30 days'],
  }),
  '/india-visa/': visa('India visa', {
    lead: 'India offers an online e-Visa to citizens of many countries, and a regular visa to others. Indian citizens and OCI card holders do not need one. We check which route your passport allows and complete the application.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least six months', 'One square photo, 2 x 2 inches, with a white background (we can take it at our office)', 'Emirates ID copy'],
  }),
  '/pakistan-visa/': visa('Pakistan visa', {
    lead: 'Foreign visitors to Pakistan apply for a visa online before travelling. We prepare the online application for tourism or family visits and check the photo and passport scans, which are a common cause of delay.',
    docs: ['Passport copy, valid for at least six months', 'Two passport-size photos with a white background (we can take them at our office)', 'UAE residence visa copy', 'Hotel booking or an invitation from your host in Pakistan, where requested'],
    options: ['Single entry', 'Multiple entry, up to one year', 'Multiple entry, more than one year'],
  }),
  '/sri-lanka-visa/': visa('Sri Lanka visa', {
    lead: 'Every foreign visitor to Sri Lanka needs an Electronic Travel Authorization (ETA) before arrival, including travellers whose ETA is free. We complete the online ETA application for UAE residents.',
    facts: ['The Sri Lankan ETA website says all foreign nationals must obtain an ETA before they arrive.', 'Since 25 May 2026 the tourist ETA is free for citizens of 40 countries, including UAE citizens, for a stay of 30 days with double entry.', 'The free scheme depends on your passport. Living in the UAE does not make the ETA free for other passports.', 'Citizens of a few countries need a sponsor in Sri Lanka to apply.'],
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least six months', PHOTO, 'Bank statement and a letter from your employer, if they are requested', 'Flight and hotel bookings'],
    note: 'Send us your passport and UAE visa copies by WhatsApp or email. We tell you whether your ETA is free or paid, complete the online form and send you the approval. Our service fee is separate from the official ETA fee.',
    src: [['https://eta.gov.lk/slvisa/', 'Sri Lanka Department of Immigration: Electronic Travel Authorization']],
  }),
  // Gulf and Middle East
  '/saudi-arabia-visa/': visa('Saudi Arabia visa', {
    lead: 'UAE residents can visit Saudi Arabia on a tourist eVisa, which is applied for online. It is usually issued for one year with multiple entries and stays of up to 90 days.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa and Emirates ID copies', PHOTO],
    note: 'We check your passport and UAE residence, complete the online application with the insurance it includes and send you the approved visa. Travelling more than once a year? See our <a href="/saudi-multiple-entry-visa/">Saudi multiple-entry visa</a> page. Travelling only for Umrah? See <a href="/umrah-visa/">Umrah visa</a>.',
  }),
  '/umrah-visa/': visa('Umrah visa', {
    lead: 'Muslims living in the UAE can travel to Makkah for Umrah with an Umrah visa arranged before the trip. We prepare the visa file, tell you where to give your biometrics and explain what to carry with you.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'Emirates ID copy', 'Two photos with a white background (we can take them at our office)', 'No-objection letter from your employer, or proof that you own your business', TRADE, 'Vaccination card, as required by the Saudi health rules for the season'],
    note: 'Send us your documents by WhatsApp or email. We check them, prepare the application and tell you when to give your biometrics at the VFS Tasheel centre. Many UAE residents can also perform Umrah on a Saudi tourist eVisa outside the Hajj season: see <a href="/saudi-multiple-entry-visa/">Saudi multiple-entry visa</a>. We tell you which option suits your trip.',
  }),
  '/saudi-1-year-multiple-visa/': visa('Saudi 1-year multiple visa', {
    lead: 'The one-year multiple-entry Saudi visa suits UAE residents who travel to Saudi Arabia several times a year for tourism, family visits or Umrah outside the Hajj season. Each stay can be up to 90 days.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa, valid for at least three months, and Emirates ID copy', PHOTO],
    note: 'We check your documents, complete the online application with the insurance it includes and send you the approved visa. This is the same visa as on our <a href="/saudi-multiple-entry-visa/">Saudi multiple-entry visa</a> page, where the conditions are listed. It does not allow you to work in Saudi Arabia.',
  }),
  '/bahrain-visa/': visa('Bahrain visa', {
    lead: 'Residents of the UAE and other GCC countries can apply online for a three-month, multiple-entry visit eVisa for Bahrain. The government fee is BD 29, and the official processing time is three to five working days.',
    facts: ['Your GCC residence permit must be valid for at least three more months.', 'Bahrain asks for a hotel reservation and a return ticket.', 'It also asks for a bank statement in English for three months, with a regular income of BD 300 to 500 a month, or BD 150 for each day of the visit.'],
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months; six is safer', 'Bank statement in English for the last three months', 'Hotel reservation and return ticket'],
    note: 'We check your documents against the official conditions, complete the online application and help you pay the government fee. Our service fee is separate from the BD 29 government fee.',
    src: [['https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=1876', 'Bahrain eGovernment portal: Visit eVisa for GCC residents']],
  }),
  '/oman-visa/': visa('Oman visa', {
    lead: 'Oman is a short drive from the UAE, but UAE residents who are not GCC citizens should check the entry rule before they reach the border. It depends on your passport and on the job title in your residence visa.',
    facts: ['GCC citizens do not need a visa for Oman.', 'Residents of GCC countries with certain passports and approved professions can enter for 14 days without a visa. This stay cannot be extended or changed to a residence visa.', 'Other travellers apply online on the Royal Oman Police eVisa website, evisa.rop.gov.om.'],
    docs: [
      { h: 'Documents if you live in the UAE', list: ['Passport copy', 'UAE residence visa copy', 'Photo with a white background'] },
      { h: 'Documents if you are visiting the UAE', list: ['Passport copy', 'Photo with a white background'] },
    ],
    src: [['https://fm.gov.om/visitors/entry-visas', 'Foreign Ministry of Oman: Entry visas']],
  }),
  '/jordan-visa/': visa('Jordan visa', {
    lead: 'Some visitors to Jordan receive a visa on arrival, and others need approval before they travel. The rule depends on your passport, and we confirm it before you book.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Two passport-size photos with a white background', 'No-objection letter from your employer, or proof that you own your business'],
  }),
  '/lebanon-visa/': visa('Lebanon visa', {
    lead: 'UAE residents who need a visa for Lebanon prepare an application with a letter from their sponsor that states the reason for the visit and the salary. We prepare the file for tourism, family or business trips.',
    docs: ['Original passport with a photocopy that includes the UAE residence page, both valid for at least six months', 'One passport-size photo', 'No-objection letter from your sponsor that states the reason for the visit and your salary, or a separate salary certificate', 'Trade licence copy, for business partners and traders', 'Invitation letter from Lebanon that states the purpose of the trip, for business visits', 'Bank statement for the last three months'],
    options: ['Single entry'],
    note: 'We confirm the current entry rule for your passport, prepare the letters and the form, and tell you when the original passport is needed. Please also read your own government\'s travel advice for Lebanon before you book.',
  }),
  '/egypt-visa/': visa('Egypt visa', {
    lead: 'UAE residents travelling to Egypt may need a visa in advance, depending on their passport. The documents are different for a holiday and for a business trip, so choose the right list below.',
    docs: [
      { h: 'Documents for an Egypt tourist visa', list: ['Original passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Letter from your employer to the Consulate of Egypt with your salary, job title, joining date and purpose of travel', 'Two passport-size photos with a white background (we can take them at our office)', 'Original bank statement for the last three months, with bank stamp'] },
      { h: 'Documents for an Egypt business visa', list: ['Original passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Letter from your employer to the Consulate of Egypt with your salary, job title, joining date and purpose of travel', 'Two passport-size photos with a white background', 'Original invitation from the Egyptian company, stamped and signed'] },
    ],
    options: ['Tourist visa, single entry', 'Business visa, single entry'],
  }),
  // Africa
  '/morocco-visa/': visa('Morocco visa', {
    lead: 'Travellers from the UAE who need a visa for Morocco apply through the Consulate General of Morocco in Dubai or, for some passports, online. We confirm the route and prepare the consulate file.',
    docs: ['Original passport valid for at least six months', 'UAE residence visa valid for at least three months', 'Birth certificate', 'No-objection letter addressed to the Consulate General of Morocco in Dubai (we have a template)', 'Emirates ID copy', 'Bank statement for the last three months', 'Two passport-size photos with a white background (we can take them at our office)'],
  }),
  '/algeria-visa/': visa('Algeria visa', {
    lead: 'An Algeria business visa from the UAE needs papers from two companies: your employer in the UAE and the company that invites you in Algeria. We check that the names, dates and stamps match before you submit.',
    docs: ['Copies of the first two pages of your passport (British citizens: two copies of the whole passport)', 'Valid UAE residence visa', 'Three recent passport-size photos', 'Application form, filled in electronically, printed and signed', 'Signed and stamped letter from your UAE company that explains the purpose of the visit', 'Trade licence of the UAE company, and its members page if you are a partner', 'Signed and stamped invitation from the Algerian company', 'Current trade registration certificate of the Algerian company'],
    note: 'We review both sets of company papers, complete the form with you and can arrange pick-up and delivery of your documents in the UAE. For a family or tourist visit, ask us: the list is different.',
  }),
  '/kenya-visa/': visa('Kenya visa', {
    lead: 'Kenya no longer issues ordinary visit visas to most travellers. You need an approved Electronic Travel Authorisation (eTA) before you fly, and it is applied for online. We complete the application for UAE residents.',
    facts: ['The Kenyan government says the eTA replaces the visa for most travellers. Children and infants need one too.', 'The official fee starts at USD 30, and faster processing costs USD 100 more.', 'Normal processing takes about three working days. Travel only after you receive the approval.', 'Apply only on the official website, etakenya.go.ke, or in the Kenya Travel Authorisation app. Be careful with look-alike websites.', 'Citizens of some countries are exempt for 60 or 90 days.'],
    docs: ['Passport valid for at least six months, with one blank page', 'Passport-type photo or selfie', 'Arrival and departure details', 'Accommodation booking', 'Email address and phone number'],
    note: 'We check whether your passport is exempt, complete the eTA form, upload the documents and send you the approval. The official eTA fee is separate from our service fee, and you may also apply on your own on the official website.',
    src: [['https://www.etakenya.go.ke/faqs', 'Government of Kenya: eTA questions and answers'], ['https://etakenya.go.ke/how-to-apply', 'Government of Kenya: How to apply for an eTA']],
  }),
  '/tanzania-visa/': visa('Tanzania visa', {
    lead: 'Whether you are planning a safari or a beach holiday in Zanzibar, check the Tanzania visa rule for your passport before you book. We prepare the visa and can plan the trip around it.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'One passport-size photo', 'Return flight and accommodation details'],
    note: 'We confirm the visa type for your passport, prepare the application and, if you wish, arrange flights, hotel, travel insurance, airport transfers and city tours. The Tanzanian immigration authorities make the decision.',
  }),
  '/ghana-visa/': visa('Ghana visa', {
    lead: 'A Ghana business visa from the UAE needs an invitation from a company in Ghana and a letter from your employer or sponsor here. We prepare the file and check both letters.',
    docs: ['Passport copy, valid for at least six months', 'UAE residence visa valid for at least three months', 'Two passport-size photos with a white background (we can take them at our office)', 'No-objection letter from your company or sponsor', 'Invitation from a company in Ghana'],
    note: 'We confirm the current requirement for your passport, prepare the application and can arrange pick-up and delivery of your documents in the UAE. The consulate decides the length of stay and the validity.',
  }),
  '/south-africa-visa/': visa('South Africa visa', {
    lead: 'South Africa asks many UAE residents for a visitor visa with a complete paper file and an appointment. The bank statement, employer letter and family certificates are the parts that most often need correcting.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least six months', 'Original bank statement for the last three months, with bank stamp', PHOTO, 'No-objection letter from your employer, or proof that you own your business', TRADE, 'Yellow fever vaccination certificate, if you have travelled from or through a yellow fever area'],
    family: true,
    note: 'We tell you which documents you need, complete the form, help with flight and hotel bookings, schedule the appointment and put your file in order. The South African authorities make the decision.',
  }),
  // Russia and Central Asia
  '/russia-visa/': visa('Russia visa', {
    lead: 'A tourist or business visa for Russia needs a supporting invitation: a tourist voucher for a holiday, or a business invitation. We arrange the voucher and prepare the application for UAE residents.',
    docs: ['Original passport, valid for at least six months and signed by you', 'UAE residence visa valid for at least three months', PHOTO, 'Tourist voucher, which we arrange, or an invitation for a business visit'],
    options: ['Tourist visa, single entry, for up to 30 days'],
    note: 'We check whether your passport can use the Russian e-visa, arrange the voucher, prepare the form and can arrange pick-up and delivery of your documents in the UAE. Please read your own government\'s travel advice and check flights and payment options before you book.',
  }),
  '/ukraine-visa/': visa('Ukraine visa', {
    lead: 'Entry rules for Ukraine are special at present, so do not book a trip before you have checked them. Ask the Consulate of Ukraine in Dubai whether a visa is being issued for your purpose, and read your government\'s travel advice.',
    docs: ['Passport valid for at least six months', 'UAE residence visa valid for at least three months', 'Two passport-size photos with a white background (we can take them at our office)', 'No-objection letter from your sponsor', 'Bank statement for the last three months'],
    note: 'If the consulate accepts your type of application, we prepare the form and the supporting letters with you.',
  }),
  '/armenia-visa/': visa('Armenia visa', {
    lead: 'Many UAE residents may not need a visa for Armenia: during 2026 Armenia opened visa-free entry to holders of GCC residence permits with certain passports. We check this first, so you do not pay for a visa you do not need.',
    facts: ['Armenia\'s foreign ministry announced visa-free entry from 1 January to 1 July 2026 for citizens of 113 countries who hold a residence card from a GCC country, an EU or Schengen country or the USA.', 'The residence card had to be a physical card valid for at least six months from the day of entry. Copies and mobile IDs were not accepted.', 'The dates have been set for limited periods, so confirm the rule for your travel date on mfa.am before you book.'],
    docs: ['Passport valid for at least six months longer than your trip', 'UAE residence visa valid for at least three months, and your original Emirates ID', 'No-objection letter from your sponsor or company', PHOTO],
    note: 'If you need a visa, we arrange the invitation where one is required and prepare the application. The Armenian authorities make the decision.',
    src: [['https://kuwait.mfa.am/en/news/2026/01/01/important-clarifications-regarding-updates-on-visa-free-entry-to-armenia/15211', 'Embassy of Armenia in Kuwait: Visa-free entry to Armenia, 1 January 2026']],
  }),
  '/kazakhstan-visa/': visa('Kazakhstan visa', {
    lead: 'Citizens of many countries can visit Kazakhstan without a visa for a short stay. If your passport needs one, the application starts with an invitation, followed by the consulate or the online system.',
    docs: ['Original passport valid for at least six months longer than the visa you ask for', 'UAE residence visa valid for at least three months', 'One passport-size photo (we can take it at our office)', 'No-objection letter from your sponsor'],
    options: ['Tourist visa, single entry, for up to 30 days'],
  }),
  '/kyrgyzstan-visa/': visa('Kyrgyzstan visa', {
    lead: 'Kyrgyzstan is a popular short holiday from the UAE, and some travellers can enter without a visa. If your passport needs one, we prepare the application from colour copies of your documents.',
    docs: ['Passport copy, valid for at least six months', 'Colour copy of your UAE residence visa', 'Two passport-size photos with a white background'],
    options: ['30 days, single entry', '30 days, double entry', '90 days, single entry'],
    note: 'We confirm whether you need a visa, prepare the application and can arrange pick-up and delivery of your documents in the UAE. The Kyrgyz authorities make the decision.',
  }),
};

export const refreshedServicePages: Record<string, Page> = {
  '/uae-visa/': {
    reviewed,
    lead: 'Do you want to visit the UAE, or invite your family or friends? We apply for UAE visit visas from Dubai with a passport copy and a photo, and we tell you the length of stay and the full cost before you pay.',
    sections: [
      { h: 'Which UAE visit visas do we handle?', list: ['Visit visa for a short stay of about 30 days', 'Visit visa for a longer stay of up to 90 days, where the applicant qualifies', 'The <a href="/multiple-visa/">five-year multiple-entry tourist visa</a> for frequent visitors', 'The <a href="/jobseeker-visa/">jobseeker visa</a> for skilled professionals who want to look for work'], note: 'Citizens of many countries receive a visa on arrival and do not need to apply in advance. We check this first.' },
      { h: 'Which documents do I need?', list: ['Passport copy, valid for at least six months', 'Passport-size photo with a white background (we can take it at our office)', 'Copy of the sponsor\'s residence visa and proof of relationship, when you invite a family member'] },
      { h: 'How we help', p: 'Send us the passport copy and photo by WhatsApp or email. We confirm the right visa, submit the application, follow it up and send you the visa. The UAE immigration authorities decide every application, and we cannot promise an approval.' },
    ],
  },
  '/uae-visa-services/': {
    reviewed,
    lead: 'Which UAE visa fits your situation? Residence visas are for people who live, work or invest in the UAE, and visit visas are for shorter stays. Here is a short guide to each option, with a link to the page that explains it.',
    sections: [
      { h: 'Residence visas without an employer', list: ['<a href="/golden-visa/">Golden Visa</a>: long-term residence for 5 or 10 years for investors, property owners, skilled professionals, talented people and outstanding students.', '<a href="/green-visa/">Green Visa</a>: five years for skilled employees, freelancers and investors who sponsor themselves.', '<a href="/freelance-visa/">Freelance visa</a>: live in the UAE and work for several clients.', '<a href="/partner-invester-visa/">Partner or investor visa</a>: for people who own a company or hold shares in one.', '<a href="/property-owner-visa/">Property owner visa</a>: for people who own property in the UAE.'] },
      { h: 'Residence visas with a sponsor', list: ['<a href="/employment-visa/">Employment visa</a>: your employer applies for the work permit and the visa.', '<a href="/family-dependents-visa/">Family visa</a>: a resident sponsors a spouse, children or parents.', '<a href="/housemaid-visa/">Housemaid visa</a>: a family sponsors a domestic worker.', '<a href="/2-year-residency-visa/">Two-year residency visa</a>: the usual length for employment, investor and family visas.'] },
      { h: 'Visit visas', list: ['<a href="/tourist-visa/">Tourist visa</a>: a short holiday or family visit.', '<a href="/multiple-visa/">Five-year multiple-entry visa</a>: for frequent visitors, without a sponsor.', '<a href="/jobseeker-visa/">Jobseeker visa</a>: 60, 90 or 120 days to look for work.'] },
      { h: 'How we help', p: 'Tell us your passport, your job or business and how long you want to stay. We compare the options with you, list the documents and the government fees, and prepare the application. The immigration authority decides every case.' },
    ],
  },
  '/international-visa-services/': {
    reviewed,
    lead: 'We help UAE residents apply for visas to more than 50 countries. Choose your destination below to see the documents, or tell us your passport and travel dates and we will check whether you need a visa at all.',
    sections: [
      { h: 'How do I apply for a visa from the UAE?', list: ['Choose the country and the purpose of your trip: tourism, family or business.', 'Send us a copy of your passport and UAE residence visa by WhatsApp or email.', 'We confirm whether you need a visa, an e-visa or an online travel authorisation, and what the official fee is.', 'You receive a document list for your case, and we check each paper before you apply.', 'We complete the form, help with the appointment and explain the biometrics or interview if the country asks for them.'] },
      { h: 'What do most countries ask for?', list: ['Passport valid for at least six months', 'UAE residence visa valid for three to six months', 'Bank statements for the last three to six months', 'A no-objection letter from your employer, or your trade licence', 'Photos with a white background', 'Flight and hotel bookings, and travel insurance for some countries'], note: 'The embassy or immigration authority of each country decides every application and sets its own processing time. We do not promise an approval.' },
    ],
  },
  '/ejari/': {
    reviewed,
    lead: 'Ejari is the Dubai Land Department\'s register of tenancy contracts. A registered contract is needed for a mainland trade licence and for many other services. We help tenants, landlords and companies register or renew it.',
    sections: [
      { h: 'How much does Ejari cost?', p: 'As of December 2026, the Dubai Land Department lists AED 177.75 for online registration and AED 220 at a trustee centre. Our service fee is separate, and we tell you the total first.' },
      { h: 'How can a tenancy contract be registered?', list: ['Online, through the Ejari system on the Dubai Land Department website, the Dubai REST app or Dubai Now', 'In person, at an approved real estate services trustee centre', 'Through the property management company, when a licensed company manages the building'] },
      { h: 'Which documents should I prepare?', list: ['The unified tenancy contract, signed by both sides', 'Passport or Emirates ID copies of the tenant and the landlord', 'Trade licence copy, when the tenant is a company', 'Details of the property, such as the title deed copy and DEWA number, where requested'] },
      { h: 'How we help', p: 'We check that the names, dates and rent in the contract match the documents, submit the registration and send you the certificate. If you need it for a licence, we line up the dates with your <a href="/trade-license-renewal/">trade licence renewal</a>.' },
      { h: 'Official sources', html: sources([['https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract/', 'Dubai Land Department: Register or renew a tenancy contract']]) },
    ],
  },
  '/vat-services/': {
    reviewed,
    lead: 'UAE VAT is 5% on most goods and services, and a business must register when its taxable supplies and imports pass AED 375,000 in 12 months. We help small and medium companies with registration, returns and record checks on the Federal Tax Authority\'s EmaraTax portal.',
    sections: [
      { h: 'Who must register for VAT?', list: ['Mandatory: taxable supplies and imports above AED 375,000 in the last 12 months, or expected in the next 30 days', 'Voluntary: from AED 187,500, counting taxable supplies and imports or taxable expenses'], note: 'As of December 2026. Late registration carries a penalty of AED 10,000, so check your turnover every month.' },
      { h: 'Which VAT services do we offer?', list: ['Checking whether and when you must register', 'VAT registration on EmaraTax', 'Preparing and filing VAT returns, usually due within 28 days after the tax period', 'Checking tax invoices and records before you file', 'Deregistration when a business closes or falls below the threshold'] },
      { h: 'What do we need from you?', list: ['Trade licence, and passport and Emirates ID copies of the owner', 'Turnover figures for the last 12 months', 'Sales and purchase invoices for the tax period', 'Bank details for the business'] },
      { h: 'Read more', p: 'Our guide to <a href="/2024/12/02/expert-vat-services-in-uae-your-guide-to-navigating-tax-compliance/">VAT in the UAE</a> explains filing, the 2026 changes and the penalties, with official sources.' },
      { h: 'Official sources', html: sources([['https://tax.gov.ae/en/taxes/Vat/Vat.Topics/registration.for.vat.aspx', 'Federal Tax Authority: Registration for VAT']]) },
    ],
  },
  '/trade-license-reduction-of-payment-voucher-new/': {
    reviewed,
    lead: 'Is the payment voucher for your Dubai trade licence higher than you expected? We go through it line by line, explain what each fee is for and tell you honestly whether anything can be reduced.',
    sections: [
      { h: 'Why is my payment voucher so high?', list: ['It combines the licence fee with fees collected for other authorities.', 'Some fees depend on your activities and on your premises.', 'Late renewal adds fines for each month of delay.', 'An activity you no longer use can keep a fee on the licence.'] },
      { h: 'What can be done?', list: ['Check that the rent, activities and legal form on the voucher are correct, and ask for a correction if they are not', 'Remove activities you do not use with a <a href="/amendment-of-trade-license/">licence amendment</a>', 'Ask about a settlement of licence fines, where the law allows it', 'Ask whether payment in instalments is available for your licence', 'Consider <a href="/freeze-your-license/">freezing the licence</a> if the business is not active'], note: 'Government fees are set by law. No company can offer a discount on them, and the authority decides every request.' },
      { h: 'How we help', p: 'Send us the voucher and your licence copy. We explain each line, and prepare the request if there are grounds for one. See also our guide to <a href="/trade-license-renewal/">trade licence renewal</a> with the published fees and fines.' },
    ],
  },
  '/trade-license-liquidation-cancellation/': {
    reviewed,
    lead: 'If your business in Dubai has stopped, cancel the trade licence properly instead of letting it expire: fees and fines can keep growing. We handle the cancellation of sole establishments and the liquidation of companies.',
    sections: [
      { h: 'What must be done before a licence is cancelled?', list: ['Employees\' work permits and visas are cancelled with MOHRE and the immigration authority.', 'Companies prepare a partners\' decision to close the business, signed before a notary.', 'Commercial companies such as an LLC appoint a liquidator.', 'Outstanding fines and fees are settled, and clearances are collected from the authorities that ask for them.', 'The company is deregistered for tax, if it was registered.', 'The licence is cancelled with the Dubai Department of Economy and Tourism.'], note: 'A late VAT deregistration is penalised separately, so start the tax step early.' },
      { h: 'Which documents do we need?', list: ['Trade licence copy', 'Memorandum of Association, for companies', 'Passport and Emirates ID copies of the owner or partners', 'Tenancy contract', 'List of employees with visas on the company'] },
      { h: 'How we help', p: 'We check the open files of your company, list the steps and costs in the right order, prepare the documents and follow each authority until the cancellation certificate is issued. If you may start again soon, compare this with <a href="/freeze-your-license/">freezing the licence</a>.' },
    ],
  },
  '/freeze-your-license/': {
    reviewed,
    lead: 'Freezing a Dubai trade licence pauses the business without closing it. It can suit an owner who will be away or who wants to stop trading for a while and come back with the same company.',
    sections: [
      { h: 'Can I freeze my trade licence in Dubai?', p: 'Dubai\'s law on economic activities (Law No. 13 of 2011, Article 13) lets an owner apply to stop the licensed activity for a period. The Department of Economy and Tourism decides the request, so ask about the conditions for your activity before you stop trading.' },
      { h: 'Freeze or cancel: which is better?', list: ['Freeze if you expect to work again with the same company, name and partners.', '<a href="/trade-license-liquidation-cancellation/">Cancel</a> if the business has ended, so that no new fees build up.', 'You must not trade while the licence is frozen.'] },
      { h: 'What should I settle first?', list: ['Any fines or unpaid fees on the licence', 'Employees and visas on the company: ask what happens to them during the pause', 'The tenancy contract for the premises', 'Tax returns, which continue while the company is registered for tax'] },
      { h: 'How we help', p: 'We check whether your licence can be frozen, prepare the request, submit it and remind you before the period ends, so that you can renew, extend or cancel in time.' },
      { h: 'Official sources', html: sources([['https://dlp.dubai.gov.ae/Legislation%20Reference/2011/Law%20No.%20(13)%20of%202011.html', 'Dubai Legislation Portal: Law No. (13) of 2011']]) },
    ],
  },
  '/office-for-rent/': {
    reviewed,
    lead: 'A mainland company in Dubai needs premises with a registered tenancy contract. We help new and growing businesses find an office that suits the licence, the budget and the number of staff.',
    sections: [
      { h: 'What should I check before I rent an office?', list: ['The premises are allowed for your business activity.', 'The landlord can register the contract with <a href="/ejari/">Ejari</a>.', 'The space supports the number of visas you plan to apply for.', 'The contract dates match your licence dates.', 'The rent, deposit, service charges and notice period are written in the contract.'] },
      { h: 'What do we need to know?', list: ['Your activity and licence type', 'Number of desks or square feet', 'Preferred area in Dubai', 'Yearly budget and start date'] },
      { h: 'How we help', p: 'We help you find a suitable office, check the contract against your licence needs and register it with Ejari. If you are starting a company, we do this together with your <a href="/business-setup/">business setup</a>, so you do not pay rent for premises that do not fit the licence.' },
    ],
  },
  '/insurance-sevices/': {
    reviewed,
    lead: 'Companies in the UAE need several kinds of insurance, and some are required before a visa or a contract is approved. We help you understand which cover you need and arrange quotations.',
    sections: [
      { h: 'Which insurance can we help with?', list: ['Health insurance for employees and their families, which is linked to residence visas', 'Workers\' protection insurance for private sector employees', 'Travel medical insurance for visa applications, for example for a <a href="/schengen-visa/">Schengen visa</a>', 'General business cover, such as property and liability insurance'] },
      { h: 'What do we need for a quotation?', list: ['Trade licence copy', 'List of employees with age and visa status, for health insurance', 'Travel dates and destinations, for travel insurance', 'Description of the business and its premises, for business cover'] },
      { h: 'How we help', p: 'We are a consultancy, not an insurance company. We explain what the authorities ask for and help you arrange the cover and the paperwork. The insurer issues the policy and decides claims.' },
    ],
  },
  '/biz-solutions/': {
    reviewed,
    lead: 'Running a company in Dubai involves more than the licence. Biz Solutions brings together the four services that most companies need every year: VAT, Ejari, office space and insurance.',
    sections: [
      { h: 'What is included in Biz Solutions?', list: ['<a href="/vat-services/">VAT services</a>: registration, returns and record checks on EmaraTax.', '<a href="/ejari/">Ejari</a>: registration and renewal of your tenancy contract.', '<a href="/office-for-rent/">Office for rent</a>: premises that suit your licence and number of staff.', '<a href="/insurance-sevices/">Insurance services</a>: health, travel and business cover.'] },
      { h: 'Why use one team?', p: 'These tasks depend on each other. The licence renewal needs a valid Ejari, the Ejari needs a signed tenancy contract, and employee visas need health insurance. When one team watches the dates, nothing waits for a missing paper.' },
      { h: 'How we help', p: 'Send us your trade licence and tell us which services you use now. We make a list of the dates and documents for the year and quote only for the work you want us to do. For government transactions, see <a href="/company-pro-services/">company PRO services</a>.' },
    ],
  },
  '/web-design/': {
    reviewed,
    lead: 'We design business websites in Dubai that explain what you do, load well on phones and make it easy for customers to call, message or visit you.',
    sections: [
      { h: 'What do we design?', list: ['Company websites', 'Online shops', 'Landing pages for one service or campaign', 'New designs for older websites'] },
      { h: 'What do we need from you?', list: ['Your logo, colours and photos, if you have them', 'A list of your services or products', 'Two or three websites you like', 'The action you want visitors to take: call, WhatsApp, form or online order'] },
      { h: 'How the work is done', list: ['We talk about your business and agree the pages.', 'You receive a design to review.', 'We make your changes and prepare the final pages.', 'We test the website on phones and computers before it goes live.'], note: 'For the technical build, see <a href="/websites-development-services/">website development</a>. For more visitors, see <a href="/digital-marketing/">digital marketing</a>.' },
    ],
  },
  '/websites-development-services/': {
    reviewed,
    lead: 'We build websites for companies in Dubai and across the UAE: company websites, online shops and blogs that are easy to update and work on every screen size.',
    sections: [
      { h: 'What can we build?', list: ['Company websites with service pages and contact forms', 'Online shops with product pages', 'Blogs and news sections', 'Changes and repairs to an existing website'] },
      { h: 'What is part of a good website?', list: ['Fast loading on mobile phones', 'A secure connection (HTTPS)', 'Clear page titles and descriptions, so that search engines understand each page', 'Buttons for calls and WhatsApp', 'Access and passwords that belong to you, not to the developer'] },
      { h: 'How the work is done', list: ['You tell us the pages and functions you need.', 'We send a written quotation with the scope of the work.', 'We build a test version for you to check.', 'We put the website online after your approval and explain how to update it.'], note: 'Not sure how it should look? Start with <a href="/web-design/">web design</a>.' },
    ],
  },
  '/digital-marketing/': {
    reviewed,
    lead: 'Digital marketing brings customers to your business through Google, social media and paid adverts. We help companies in the UAE choose the channels that fit their budget and measure the results.',
    sections: [
      { h: 'Which services do we offer?', list: ['Search engine optimisation (SEO): improving your website so that it can be found on Google', 'Social media management: planning and publishing posts', 'Google Ads: paid adverts for people who are searching for your service', 'Facebook and Instagram Ads: paid adverts for the audience you choose'] },
      { h: 'SEO or paid adverts: which first?', p: 'Paid adverts can bring visitors as soon as they are approved, and stop when the budget stops. SEO takes months, and the results depend on your competitors, but the visitors do not cost you for each click. Many small businesses start with a small advert budget and build SEO at the same time.' },
      { h: 'How we help', p: 'Tell us your service, your area and your monthly budget. We suggest a plan and send you a quotation. We do not promise a position on Google: nobody can.' },
    ],
  },
  '/app-development/': {
    reviewed,
    lead: 'Do you have an idea for a mobile or web app? We help UAE businesses turn it into a clear plan, a design and a working app, with a written scope before any work starts.',
    sections: [
      { h: 'What kind of apps can we help with?', list: ['Customer apps for bookings, orders or loyalty', 'Internal apps for staff, such as job sheets and attendance', 'Web apps that work in the browser without a download'] },
      { h: 'What should I prepare?', list: ['The problem that the app should solve, in one or two sentences', 'Who will use it, and on which phones', 'The three most important functions for the first version', 'Your budget and the date you need it'] },
      { h: 'How the work is done', list: ['We agree the functions and write the scope.', 'You receive screens to review before development starts.', 'We build and test the app in stages, and you try each stage.', 'We help you publish it and agree how updates will be handled.'], note: 'If you mainly need information and contact buttons online, <a href="/web-design/">a website</a> is usually cheaper than an app. We tell you so when that is the case.' },
    ],
  },
};
