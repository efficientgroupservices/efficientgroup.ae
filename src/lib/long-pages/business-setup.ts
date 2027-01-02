// Business setup in Dubai (long service page, 2,500+ words). First written by hand on 19 Dec 2026 (src/lib/page-content-business.ts);
// re-checked and expanded on 28 Dec 2026 from these official pages, all opened that day:
//   u.ae "Steps to start a business on the mainland", "Full foreign ownership of commercial companies", "Starting a business in a free zone"
//     and "Recruiting on the mainland" (each marked "Updated on: 27 Oct 2026"); u.ae "Corporate tax" and "Register for VAT" (updated 28 Oct 2026).
//   dubai.ae "Starting a Business" (no date shown) and "Establishing a branch in Dubai" (page last modified 03-04-2026).
//   Invest in Dubai knowledge base (Dubai Department of Economy and Tourism): "Request to Issue Business License" (app.invest.dubai.ae/kb/KA-09400,
//     published 18 June 2026), "Request to Book Business Name" (KA-09506, published 25 Aug 2026), "Request to Issue E-Trader License" (KA-09572,
//     published 13 April 2026). investindubai.gov.ae "Mainland companies": only its opening sentence loaded.
//   Dubai Land Department "Register / Renew Tenancy Contract" (Ejari): documents, fees, channels and time.
//   GDRFA Dubai "Establishment Card for Institutions in the Private Sector / Free Zone" (service details last updated 10/10/2023): time, Amer fee.
//     It showed NO base government fee on 28 Dec 2026, so none is stated here.
//   MOHRE "Issuance of Establishment Card": documents, channels, 2 working days.
//   Federal Tax Authority "Registration for VAT" (page updated 19 Feb 2026): AED 375,000 and AED 187,500 thresholds.
// Not opened or not loaded in this run, so not stated: DET licence fee amounts (the Invest in Dubai service card gives none), the instant licence
//   card (KA-09573, "content unavailable"), corporate tax registration deadlines and penalties, the list of the five dual-licence free zones.
// Removed on 28 Dec 2026 because no page opened that day supported it: "work with government entities" and "premises must meet municipality rules".
// Figures are "as of December 2026" and name their source. Re-check the official page before changing a number.
// 29 Dec 2026: the e-signature card lines now say that MOHRE replaced the card with an electronic authorisation service (MOHRE news, 9 Feb 2026).
// The blog guide on this topic (content/posts/business-setup-in-the-uae-a-comprehensive-guide-...) explains the rules; this page is the service page.

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-28',
  lead: `Business setup in Dubai means choosing your activity, licence type and legal form, and then registering with the right authority: the Dubai Department of Economy and Tourism (DET) for a mainland company, or a free zone authority for a free zone company. On the mainland the registration has three steps: initial approval, trade name reservation and licence issuance. Most activities allow 100% foreign ownership. Efficient Group of Companies prepares the paperwork for you, from the first application to the licence, visas and renewals.`,
  sections: [
    {
      h: `Business setup in Dubai: the short answer`,
      p: `These are the facts most new owners ask for first. Each one is explained further down, with its official source.`,
      list: [
        `Who issues the licence: DET for the mainland, through the Invest in Dubai portal or an authorised service centre. Each free zone has its own authority.`,
        `The three registration steps on the mainland: initial approval, trade name, licence (dubai.ae).`,
        `Ownership: dubai.ae states that most business activities allow 100% foreign ownership. Some strategic activities are restricted.`,
        `Trade name: AED 620 in total, valid for six months, according to Invest in Dubai (as of December 2026).`,
        `Licence fees: there is no single price. Invest in Dubai says they vary with the licence type, the legal form and the activities.`,
        `Payment: according to the UAE Government portal u.ae, the licence must be paid for within 30 days of the payment voucher, or the application is cancelled.`,
        `Validity: a mainland licence is valid for one year from the date of issue, and is then renewed every year.`,
        `After the licence: immigration and labour files, visas, and tax registration where it applies.`,
      ],
      note: `Because the cost depends on your activity, legal form, office and number of visas, we give you a written quotation before you pay anything. If you prefer to read the rules first, see our <a href="/2024/10/30/business-setup-in-the-uae-a-comprehensive-guide-to-starting-and-expanding-your-enterprise/">business setup in the UAE guide</a>.`,
    },
    {
      h: `Mainland or free zone: which one fits your business?`,
      p: `This is the first decision, because it changes who licenses you and where you can trade. dubai.ae describes the mainland as every area of Dubai outside the free zones.`,
      list: [
        `Mainland company: registered and licensed by DET. Invest in Dubai describes the mainland as the route for businesses that want to trade within the UAE.`,
        `Free zone company: licensed by the free zone authority. Dubai has more than 20 free zones, each with its own rules. According to dubai.ae, free zones offer 100% foreign ownership, customs duty and tax exemptions, and support for particular industries.`,
        `Trading on the mainland from a free zone: dubai.ae describes a "dual licence" that lets companies in certain free zones extend to the mainland without leasing extra office space, available in collaboration with five free zones. DET also lists a "branch of a free zone company" among its mainland legal forms.`,
        `Free zone legal forms include the Free Zone Establishment (FZE, a single shareholder), the Free Zone Company (FZCO, at least two shareholders) and a branch of a local or international company. u.ae adds that not every free zone registers every type.`,
        `Free zone timing: u.ae says that, after review and approval, a free zone licence is issued within 14 working days. Each zone sets its own process, so check the zone you choose.`,
      ],
      note: `In simple terms: look at the mainland if your customers are in the local market, and look at a free zone if you mainly import, export or serve clients abroad. We compare both for your activity before you decide.`,
    },
    {
      h: `Which licence type do I need?`,
      p: `The licence follows the activity. dubai.ae lists five main mainland licence types:`,
      list: [
        `Commercial licence: buying and selling goods and services, including import and export, logistics, software, construction and real estate.`,
        `Professional licence: individuals and firms that offer services based on intellectual or artistic ability, such as consultancy.`,
        `Industrial licence: manufacturing, production and packaging.`,
        `E-Trader licence: home-based individuals who sell through social media or other online platforms. See our <a href="/e-trader-license/">E-Trader licence</a> page.`,
        `Dual licence: for companies in certain free zones that want to work on the mainland too.`,
      ],
      note: `u.ae counts eight licence types on Invest in Dubai, adding the instant, SME and Intelaq licences to these five. The UAE has more than 2,000 business activities, and Invest in Dubai says one licence can cover any number of activities as long as they belong to the same category. The activity decides the licence type and the legal forms that are allowed, so it is worth getting the wording right at the start. Changing it later means a <a href="/amendment-of-trade-license/">trade licence amendment</a>.`,
    },
    {
      h: `Which legal form should I choose?`,
      p: `The legal form decides who owns the company and who is liable for its debts. u.ae reminds applicants that the legal form must match the business activity. The main mainland forms listed on dubai.ae are:`,
      list: [
        `Sole proprietorship (establishment): one owner, who is personally liable for all the obligations of the business.`,
        `Civil company: two or more partners in a professional activity, for example consultancy or training.`,
        `Limited liability company (LLC): each partner is liable only up to their share of the capital. The owner can be a UAE or foreign individual or company, and there can be up to 50 partners. DET also lists a one-person LLC.`,
        `General partnership and limited partnership: partners are liable with their personal funds, except limited partners, who are liable up to their capital share.`,
        `Private joint stock company: up to 200 shareholders, and its shares cannot be offered to the public.`,
        `Public joint stock company: the founders take part of the shares and the rest is offered to the public.`,
        `Branch of a local, free zone, GCC or foreign company: see the next section.`,
      ],
      note: `For a small or medium business the usual choice is between an LLC and a sole establishment. We explain the difference in liability, visas and cost for your case.`,
    },
    {
      h: `Can a foreign company open a branch in Dubai?`,
      p: `Yes. According to dubai.ae, a foreign company, or a company based in another emirate, can open a branch in Dubai that carries out the same activities as its parent. The branch uses the same licence type and the same legal form as the parent, and it goes through procedures similar to a new company: initial approval, name approval and any other approval the activity needs.`,
      list: [
        `Parent company abroad or in a UAE free zone: a copy of the parent's licence, plus the four documents below.`,
        `A board resolution from the parent company.`,
        `An authorisation letter from the managing director.`,
        `The parent's commercial registration certificate.`,
        `The parent's Memorandum of Association.`,
      ],
      note: `All parent company documents must be attested in the home country, counter-attested in the UAE and legally translated into Arabic. Plan this early, because part of the attestation is done in the home country before the papers reach Dubai.`,
    },
    {
      h: `Can a foreigner own 100% of a company in Dubai?`,
      p: `For most activities, yes. u.ae explains that Federal Decree-Law No. 26 of 2020, in effect since early 2021, removed the old 49% limit on foreign shareholding in mainland companies, and that the rules are now part of Federal Decree-Law No. 32 of 2021 on Commercial Companies. dubai.ae states that most activities allow 100% foreign ownership, while some strategic sectors still need an Emirati partner.`,
      list: [
        `Who decides: the UAE Cabinet sets the activities of "strategic impact" and their licensing conditions, on the recommendation of a committee.`,
        `Restricted activities named on u.ae: security, defence and military activities; telecommunications; banks, exchange houses, financing and insurance.`,
        `Other restricted categories named on u.ae: commercial agencies, organising Hajj and Umrah, Quran recitation institutes and fishing.`,
        `Service agent: u.ae lists an attested service agent contract among the licence documents for civil establishments and for companies wholly owned by non-GCC nationals. The agent is appointed by an agreement attested by a notary public or a court.`,
      ],
      note: `If your activity needs a partner or an agent, see our <a href="/local-sponsership-arrange/">local sponsorship</a> service. We check your exact activity against the current restricted list before you apply.`,
    },
    {
      h: `How do I set up a mainland company in Dubai, step by step?`,
      p: `The UAE Government portal lists the standard steps, and DET groups the registration itself into three: initial approval, trade name and licence. Applications are made on the Invest in Dubai portal, which is open at all hours and needs a verified account, or in person at an authorised service centre.`,
      list: [
        `Identify your business activity or activities.`,
        `Select the legal form that matches the activity.`,
        `Reserve your trade name. In Dubai you can do this before or after initial approval.`,
        `Apply for initial approval. DET reviews the application and its documents. u.ae notes that foreign investors first need the approval of the General Directorate of Residency and Foreigners' Affairs.`,
        `Prepare the Memorandum of Association (MoA) and, where required, the service agent agreement, and have them attested.`,
        `Choose a business location and sign the tenancy contract. In Dubai the lease must be registered with <a href="/ejari/">Ejari</a>.`,
        `Get any additional approvals your activity needs from other authorities.`,
        `Submit the documents, pay the fees within 30 days of the payment voucher and receive the licence.`,
      ],
      note: `Invest in Dubai says the licence can also be issued through the portal when the owner is outside the UAE. The documents still have to be complete, so allow time for the attestation of any foreign papers.`,
    },
    {
      h: `What is initial approval?`,
      p: `Initial approval means the government has no objection to the business being established. It lets you go on to the next steps, such as renting premises and signing the MoA, but it does not yet allow you to operate or trade. According to dubai.ae, the essential documents are:`,
      list: [
        `A copy of the passport or Emirates ID of each licensee`,
        `A copy of the residence permit or visa of the applicant, if they have one`,
        `The articles of association (not needed for a one-person LLC)`,
        `A feasibility study, for private and public joint stock companies`,
        `For a branch: the parent company documents listed in the branch section above`,
      ],
      note: `Documents issued outside the UAE must be attested by the UAE Embassy and the foreign ministry in the country of origin, counter-attested by the UAE Ministry of Foreign Affairs, then legally translated into Arabic with the translation attested by the UAE Ministry of Justice. This is usually the slowest part for foreign companies, so start it early. Our <a href="/documents-clearing-services/">documents clearing</a> team handles attestation and translation.`,
    },
    {
      h: `What are the rules and the fee for a trade name?`,
      p: `The trade name is the official name of the business on its licence and contracts. u.ae says it must be followed by the legal form (for example LLC or EST), must not violate public morals or public order, must suit the activity and the legal status of the business, must not include names of religions or governing authorities, and must not already be registered. Invest in Dubai adds the Dubai rules and the cost (as of December 2026):`,
      list: [
        `Fee: AED 620 in total. A premium name carries an extra AED 1,000 to AED 3,000.`,
        `The fee must be paid within 72 hours of the payment voucher. Once it is paid, the name is reserved instantly.`,
        `The reservation is valid for six months. If no licence is issued, the name is cancelled automatically when that period ends.`,
        `The name is written in Arabic and English, and it is transliterated, not translated.`,
        `A personal name needs the first and last name of an owner or partner: the family name alone is not accepted.`,
        `Names that begin with "Universal", "Middle East" or "International" are not allowed, and symbols such as dots and slashes cannot be used.`,
        `The name must not match or resemble a registered local or international trademark.`,
      ],
      note: `The emirate's economic department registers the trade name, while trademarks are registered at federal level by the Ministry of Economy and Tourism. We search the name for you and suggest alternatives if it is taken.`,
    },
    {
      h: `Do I need an office and Ejari?`,
      p: `A mainland business needs a physical address. u.ae states that all businesses in the UAE must have one and must provide an office or warehouse rental agreement, and that in Dubai the agreement must be registered with Ejari. According to Dubai Land Department (as of December 2026):`,
      list: [
        `Where: the Dubai REST app, the department's website, Dubai Now, or a Real Estate Services Trustee Centre.`,
        `Documents at a trustee centre: the original Unified Tenancy Contract and the applicant's Emirates ID, plus a power of attorney if a representative applies.`,
        `Fee online: AED 177.75 in total (AED 100 registration, AED 10 knowledge fee, AED 10 innovation fee, and a service partner fee of AED 55 plus VAT).`,
        `Fee at a trustee centre: AED 220 in total.`,
        `Time at a trustee centre: 25 minutes, not counting waiting time.`,
      ],
      note: `If you do not have premises yet, we can help with an <a href="/office-for-rent/">office for rent</a> and with the <a href="/ejari/">Ejari registration</a>. Some licence options have their own conditions on premises. For example, Invest in Dubai says an E-Trader may not open a business office and needs a valid Makani number for the home address. The <a href="/instant-license-services/">instant licence</a> has its own rules too, which we explain before you choose.`,
    },
    {
      h: `Which activities need extra approvals?`,
      p: `Some activities need approval from another authority before the licence is issued. Examples from the UAE Government portal:`,
      list: [
        `Manpower supply and recruitment: Ministry of Human Resources and Emiratisation (MOHRE)`,
        `Banks, exchange houses and insurance: Central Bank of the UAE`,
        `Financial consultancy, share broking and investment advice: Securities and Commodities Authority`,
        `Travel agencies with ticketing and air cargo: General Civil Aviation Authority`,
        `Telecommunications: Telecommunications and Digital Government Regulatory Authority (TDRA)`,
        `Agriculture, veterinary and environmental consulting: Ministry of Climate Change and Environment`,
        `Land transport and the registration of boats and ships: Ministry of Energy and Infrastructure`,
        `Auditing, branches of foreign companies and representative offices: the federal economy ministry`,
        `Publishing, printing, advertising and film: the media regulator`,
        `Legal, security and financial securities activities: their own regulators, before the initial approval`,
      ],
      note: `Check this before you sign a lease. If the approval has conditions you cannot meet, it is better to know before you have paid rent.`,
    },
    {
      h: `Which documents do I need for the licence?`,
      p: `u.ae lists these for all legal forms:`,
      list: [
        `The initial approval receipt and the documents already submitted`,
        `The lease contract, registered with Ejari in Dubai`,
        `The attested Memorandum of Association, for companies`,
        `Approvals from other government entities, if your activity needs them`,
        `The attested service agent contract, where the legal form requires an agent`,
      ],
      note: `Invest in Dubai adds two points that owners often ask about. The applicant needs a verified Invest in Dubai account. And no bank guarantee is asked for to issue a standard licence, with one exception named on the service card: the activity of leasing and managing other people's property.`,
    },
    {
      h: `How long does business setup in Dubai take?`,
      p: `Each authority publishes an expected time for its own step. These are the published figures as of December 2026. They are the authorities' own estimates for complete applications, not promises, and we cannot promise them either.`,
      list: [
        `Trade name: reserved instantly once the fee is paid (Invest in Dubai).`,
        `Mainland licence: usually issued the same day; around three working days when external approvals are required (Invest in Dubai).`,
        `Ejari at a trustee centre: 25 minutes, not counting waiting time (Dubai Land Department).`,
        `Immigration establishment card: 48 hours (GDRFA Dubai).`,
        `MOHRE establishment card: 2 working days (MOHRE).`,
        `Free zone licence: within 14 working days after review and approval (u.ae).`,
      ],
      note: `The steps between these are what take the time: attesting foreign documents, finding premises, signing the MoA and waiting for another authority's approval. A simple activity with a ready office and UAE documents moves quickly. A regulated activity with a parent company abroad takes much longer.`,
    },
    {
      h: `What happens after the licence is issued?`,
      p: `The licence lets you trade, but a company that wants to hire staff and sponsor visas has more registrations to complete. u.ae describes them in two stages, and this is where setup turns into PRO work:`,
      list: [
        `MOHRE establishment file: the company registers with the Ministry of Human Resources and Emiratisation and receives an establishment card and number linked to its licence. MOHRE asks for a valid trade licence, the rental contract and the owners' Emirates ID or residence copies.`,
        `Electronic authorisation: u.ae describes an e-signature card that is needed before work permits. MOHRE announced in February 2026 that a free electronic authorisation service in its app has replaced that card.`,
        `Immigration establishment card: the company opens its file with GDRFA Dubai. GDRFA asks for the list of partners and the passport copies of the authorised signatories. MOHRE in turn asks for a copy of this card, so the names on both files must match.`,
        `Visas: the investor or partner visa, then <a href="/employment-visa/">employment visas</a> for staff and <a href="/family-dependents-visa/">family visas</a>. u.ae says a work entry permit is valid for two months, and in that time the employee completes the medical test and the Emirates ID application.`,
        `A corporate bank account, and a Wages Protection System (WPS) account for paying salaries.`,
        `Yearly <a href="/trade-license-renewal/">trade licence renewal</a>, with a valid Ejari.`,
      ],
      note: `Our <a href="/company-pro-services/">company PRO services</a> cover all of these, so one team takes you from the first application to a working company.`,
    },
    {
      h: `Which taxes does a new company in Dubai need to think about?`,
      p: `Two federal taxes matter to most new companies. Both are managed by the Federal Tax Authority (FTA), and registration is done on its website.`,
      list: [
        `Corporate tax: according to u.ae, the rate is 0% on taxable income up to AED 375,000 and 9% on taxable income above AED 375,000. It applies to financial years that start on or after 1 June 2023.`,
        `Who it covers: u.ae says it applies to all businesses and individuals that carry out business activities under a commercial licence in the UAE. Free zone businesses are covered too, and u.ae says free zone tax incentives continue for those that meet the regulatory requirements and do not do business on the mainland.`,
        `VAT: the standard rate is 5%. The FTA says a business must register when its taxable supplies and imports pass AED 375,000 over the previous 12 months, or are expected to pass it in the next 30 days.`,
        `Voluntary VAT registration: possible from AED 187,500 of taxable supplies and imports, or of taxable expenses.`,
      ],
      note: `The FTA sets the deadlines for corporate tax registration and filing, so check its website as soon as the licence is issued. Our <a href="/vat-services/">VAT services</a> page explains the VAT side in more detail. For tax advice on your own figures, speak to a registered tax agent.`,
    },
    {
      h: `How much does business setup in Dubai cost?`,
      p: `There is no single price, and we would rather tell you that than quote a low figure that grows later. Invest in Dubai publishes no fixed amount for a standard licence, because the fees vary with the licence type, legal form and activities. These are the amounts the authorities do publish, as of December 2026:`,
      list: [
        `Trade name: AED 620, or AED 1,000 to AED 3,000 more for a premium name (Invest in Dubai).`,
        `Ejari: AED 177.75 online or AED 220 at a trustee centre (Dubai Land Department).`,
        `E-Trader licence: AED 1,070 licence fee, plus AED 300 Dubai Chamber membership for commercial activities, paid again at each yearly renewal (Invest in Dubai).`,
        `MOHRE establishment card: MOHRE says its website and app charge only the government fees shown on its service page, and a business centre may add a commission of up to AED 72.`,
        `Immigration establishment card through an Amer centre: AED 100 is added to the authority's fee (GDRFA Dubai). The GDRFA service page did not show the base fee when we checked it, so we confirm it at the time of applying.`,
      ],
      note: `On top of these come the licence voucher itself, office rent, the MoA and its attestation, attestation and translation of foreign documents, any outside approval, and the visa costs for each person. We send you an itemised quotation that separates government fees from our service fee, and you approve it before we start.`,
    },
    {
      h: `Common mistakes that delay a new licence`,
      list: [
        `Choosing an activity that does not match what the business really does, then needing an amendment.`,
        `Signing a lease before checking that the premises suit the activity and the approvals can be obtained.`,
        `Picking a trade name that breaks the naming rules, or using only a family name.`,
        `Missing the 72 hours to pay for the trade name, or letting the six-month reservation run out before the licence is issued.`,
        `Foreign documents that are not attested and translated.`,
        `Letting the licence payment voucher pass its 30 days, which cancels the application.`,
        `Choosing an E-Trader licence and expecting a visa from it. Invest in Dubai says foreign investors cannot get a residence visa with that licence.`,
        `Forgetting the steps after the licence: labour file, establishment card, visas and tax registration.`,
      ],
    },
    {
      h: `Checklist before you start`,
      list: [
        `Activity or activities written down in plain words`,
        `Mainland or free zone decided`,
        `Legal form and partners agreed, with each partner's share`,
        `Three or more trade name options, checked against the naming rules`,
        `Passport copies of all partners, and UAE visa and Emirates ID copies if they are residents`,
        `Parent company documents attested and translated, if you are opening a branch`,
        `Budget for licence, office, visas and attestation`,
        `Any special approval for your activity identified`,
        `A plan for corporate tax and VAT registration`,
      ],
    },
    {
      h: `How does the process work with Efficient Group?`,
      p: `We keep the same order for every client, so you always know what comes next and what it costs.`,
      list: [
        `Free consultation: you tell us what the business will do, and we suggest the activity wording, licence type and legal form to consider.`,
        `Written quotation: government fees and our service fee are shown separately, and nothing starts until you approve it.`,
        `Document check: we check passports, visas, parent company papers and attestation before anything is submitted.`,
        `Applications: we apply for the trade name and the initial approval, arrange the MoA and help with the office and Ejari.`,
        `Licence: we submit the final documents, send you the payment voucher and deliver the licence with the government receipts.`,
        `After the licence: we open the labour and immigration files and process the visas you need.`,
        `Reminders: we note your renewal dates and contact you before they are due.`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Dubai, working since 2010. We are not a government office: we prepare, submit and follow up your applications with the authorities. We advise on the activity, licence type and legal form, apply for initial approval and the trade name, arrange the MoA and its attestation, help with the office and Ejari, obtain the licence and then open the immigration and labour files and process the visas. After that we keep the company in order with <a href="/trade-license-renewal/">renewals</a>, <a href="/amendment-of-trade-license/">amendments</a>, <a href="/freeze-your-license/">licence freezing</a> and, if you ever need it, <a href="/trade-license-liquidation-cancellation/">cancellation and liquidation</a>. Companies that need workers for a project can also use our <a href="/manpower-supplier-in-uae/">manpower supply service in Dubai</a>. Licences and approvals are issued by the UAE authorities, and no consultant can promise a government decision or a processing time. The first consultation is free.`,
    },
    {
      h: `Business setup in Dubai: frequently asked questions`,
      html: faq([
        [`Can a foreigner own 100% of a mainland company in Dubai?`, `For most activities, yes. dubai.ae states that most business activities allow 100% foreign ownership, while some strategic sectors still need an Emirati partner. u.ae names security and defence, telecommunications, banking and insurance among the restricted activities. We check your activity against the current list before you apply.`],
        [`What are the steps to get a trade licence in Dubai?`, `DET groups them into three: get initial approval, reserve your trade name and collect the licence. Before that you choose the activity and legal form. In between you sign the MoA, rent premises and register the lease with Ejari, and get any approval your activity needs from another authority.`],
        [`What is the difference between mainland and free zone?`, `A mainland company is licensed by DET and is the usual route for trading within the UAE. A free zone company is licensed by its free zone authority, with 100% foreign ownership and customs benefits, and it uses a dual licence or a mainland branch to work on the mainland.`],
        [`Do I need an office to open a company in Dubai?`, `Yes, for a standard mainland licence. u.ae says every business needs a physical address, and in Dubai the tenancy contract must be registered with Ejari. Some licence options differ: an E-Trader works from home with a Makani number and may not open a business office.`],
        [`How long does it take to set up a company in Dubai?`, `It depends on your documents and approvals. Invest in Dubai says a mainland licence is usually issued the same day once the application is complete, or in around three working days when outside approvals are needed. Attestation, the lease and the MoA usually take longer than the licence itself.`],
        [`How much does a trade licence cost in Dubai?`, `There is no single price. Invest in Dubai says licence fees vary with the licence type, legal form and activities. As of December 2026 the trade name costs AED 620 and Ejari costs AED 177.75 online. We give you an itemised quotation before you pay anything.`],
        [`What do I need after the licence to hire staff?`, `You need a MOHRE establishment file with its electronic authorisation, and an immigration establishment card from GDRFA Dubai. After that the company can apply for work permits, entry permits and residence visas for its employees. Our PRO team opens both files for you.`],
        [`Does a new company have to pay corporate tax and VAT?`, `It depends on the figures. According to u.ae, corporate tax is 0% on taxable income up to AED 375,000 and 9% above that. VAT registration is mandatory once taxable supplies and imports pass AED 375,000 in 12 months, and voluntary from AED 187,500.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page, all checked on 28 December 2026. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://www.dubai.ae/starting-a-business`, `dubai.ae: Starting a business`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland`, `UAE Government portal: Steps to start a business on the mainland`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/full-foreign-ownership-of-commercial-companies`, `UAE Government portal: Full foreign ownership of commercial companies`],
        [`https://app.invest.dubai.ae/kb/KA-09400`, `Invest in Dubai: Request to issue a business licence`],
        [`https://app.invest.dubai.ae/kb/KA-09506`, `Invest in Dubai: Request to book a business name`],
        [`https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract/`, `Dubai Land Department: Register or renew a tenancy contract (Ejari)`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/recruiting-on-the-mainland-`, `UAE Government portal: Recruiting on the mainland`],
        [`https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax`, `UAE Government portal: Corporate tax`],
        [`https://tax.gov.ae/en/taxes/Vat/vat.topics/registration.for.vat.aspx`, `Federal Tax Authority: Registration for VAT`],
      ]),
    },
  ],
};

export default page;
