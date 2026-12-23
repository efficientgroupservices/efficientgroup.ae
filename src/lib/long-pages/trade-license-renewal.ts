// Trade licence renewal in Dubai (long page, 2,000+ words). Written 20 Dec 2026 from official pages opened that day:
//   Dubai Legislation Portal (dlp.dubai.gov.ae): Law No. (13) of 2011 Regulating the Conduct of Economic Activities in the Emirate of Dubai
//     (Articles 8, 10, 13, 17, 19, 30, 31) and Executive Council Resolution No. (13) of 2011 Approving Fees and Fines of the DED (Schedules 1 and 2).
//   Invest in Dubai knowledge base: "Request to Issue Business License" (app.invest.dubai.ae/kb/KA-09400, published 18 June 2026)
//     and the "Renew License" form (app.invest.dubai.ae/license/renew).
//   Dubai Land Department: "Register / Renew Tenancy Contract" (dubailand.gov.ae, site updated 17 Dec 2026) for Ejari documents, fees and time.
//   Government of Dubai Media Office: auto renewal by SMS to 6969 (16 June 2020 and 16 Feb 2021), Dubai Unified Licence (11 Dec 2023, 12 Nov 2025),
//     economic measures (2 April 2026).
//   u.ae "Steps to start a business on the mainland" (updated 27 Oct 2026), dubai.ae "Starting a Business" and "Closing your Business" (modified 3 April 2026).
// Not confirmed on an official page in this run, so not stated: the current DET renewal document list and any 2026 change to the 2011 fee and fine schedules.
// Figures are "as of December 2026" and quote the source they come from. Re-check the official page before changing a number.

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-20',
  lead: `Trade licence renewal in Dubai is a yearly task with the Dubai Department of Economy and Tourism (DET): a mainland licence is valid for one year from the date of issue, and Dubai's licensing law asks the business to renew during the last month before it expires. You renew on the Invest in Dubai portal or at an authorised service centre, with a tenancy contract registered in Ejari, and pay the fees shown on the payment voucher. Efficient Group of Companies prepares the renewal for you and gives you the full cost in writing before you pay.`,
  sections: [
    {
      h: `Trade licence renewal in Dubai: the short answer`,
      p: `These are the facts most owners look for first. Each one is explained further down, with its source.`,
      list: [
        `Validity: one year from the date of issue, according to the Invest in Dubai service card for business licences (published June 2026).`,
        `When to renew: within the last month before the expiry date (Article 8 of Dubai Law No. 13 of 2011).`,
        `Where: the Invest in Dubai portal, or an authorised DET service centre.`,
        `What you need first: premises with a tenancy contract registered in Ejari, and any approval from another authority that your activity needs.`,
        `Cost: it changes with the licence type, legal form and activities. The legal fee schedule lists AED 600 for the renewal itself, and the voucher adds other government fees.`,
        `Late renewal: the fine schedule lists AED 250 for missing the renewal period and AED 200 for each month of delay.`,
        `Free zone companies do not renew with DET. They renew with their own free zone authority.`,
      ],
    },
    {
      h: `When does a Dubai trade licence expire, and when should I renew?`,
      p: `The expiry date is printed on the licence. Article 8 of Law No. 13 of 2011, which regulates economic activities in Dubai, sets the licence period at one year, renewable for the same period. The same article says a business may ask for a longer period, up to four years, if the department approves. It also says the licence must be renewed within the last month before it expires.`,
      note: `The law does not describe a free period after the expiry date. So the safe plan is simple: put the expiry date in your calendar and begin six to eight weeks before it. That leaves time to renew the tenancy contract and Ejari, which must be in place first.`,
    },
    {
      h: `Who renews with DET, and who renews somewhere else?`,
      p: `DET, through its Dubai Business Registration and Licensing Corporation, licenses businesses on the Dubai mainland. The Invest in Dubai service card lists the mainland legal forms it covers:`,
      list: [
        `Sole establishments and civil companies`,
        `Limited liability companies, including one-person companies`,
        `General and limited partnerships`,
        `Private and public joint stock companies`,
        `Branches of local, free zone, GCC and foreign companies, and branches of companies based in another emirate`,
      ],
      note: `A free zone company is licensed by the free zone authority, as dubai.ae explains, so its renewal follows that zone's rules and fees. If you are not sure which authority issued your licence, look at the logo and the issuing authority printed on it, or ask us to check.`,
    },
    {
      h: `What do I need before I renew?`,
      p: `Most delays happen before the renewal request is even sent. Check these points first:`,
      list: [
        `Your licence number, or the exact business name. The online renewal form asks for one of them.`,
        `Premises for the new licence year. Article 17 of the law ties a licence to premises that suit the activity, and u.ae states that in Dubai the lease must be registered with Ejari.`,
        `Approvals from other authorities, if your activity is regulated. u.ae gives examples such as the Central Bank for exchange and insurance and the Ministry of Human Resources and Emiratisation for recruitment, and DET has named the Roads and Transport Authority for taxi, limousine and car rental activities.`,
        `Correct licence details. Article 19 of the law requires a business to tell the department about any change to its licence information within ten working days, and Article 10 says details cannot be changed without approval.`,
        `An email address and a UAE mobile number that you can reach. DET sends the renewal details to them.`,
      ],
      note: `If a partner, the manager, the activity or the address has changed, apply for a <a href="/amendment-of-trade-license/">trade licence amendment</a> first or together with the renewal. Renewing with old details only moves the problem to next year.`,
    },
    {
      h: `How do I renew Ejari before the licence?`,
      p: `Ejari is the Dubai Land Department (DLD) register of tenancy contracts. The DLD service "Register / Renew Tenancy Contract" (page updated December 2026) gives two routes:`,
      list: [
        `Online: through the Ejari system on the DLD website, the Dubai REST app or Dubai Now. You upload a copy of the unified tenancy contract, pay the fee and receive the certificate by email after an employee approves it.`,
        `In person: at a Real Estate Services Trustee Centre, with the original unified tenancy contract, the applicant's Emirates ID and a power of attorney if a representative applies. DLD gives the expected time as 25 minutes, not counting waiting time.`,
        `Fee online, as of December 2026: AED 100 registration, AED 10 knowledge fee, AED 10 innovation fee and an AED 55 service partner fee plus VAT. DLD shows the total as AED 177.75.`,
        `Fee at a trustee centre, as of December 2026: the same government fees with an AED 95 service partner fee plus VAT. DLD shows the total as AED 220.`,
      ],
      note: `The document you receive is the e-contract registration certificate. Keep it with the licence file. Which route applies depends on the property. DLD's terms say the app route is for a tenant and a landlord who are both individuals, and that a property run by a licensed property management company is registered by that company in the Ejari system. For most office leases this means the landlord's management company or a trustee centre. Our <a href="/ejari/">Ejari registration</a> page explains the contract itself.`,
    },
    {
      h: `How do I renew a trade licence in Dubai, step by step?`,
      p: `DET lists two channels for licence services: the Invest in Dubai portal, open 24 hours a day, and authorised service centres during their working hours. The online renewal works like this:`,
      list: [
        `Step 1: open the "Renew License" page of the Invest in Dubai portal.`,
        `Step 2: enter the licence number or the business name.`,
        `Step 3: enter the email address and UAE mobile number where DET should send the renewal details.`,
        `Step 4: check the fees on the payment voucher. If a figure looks wrong, ask before paying.`,
        `Step 5: pay through one of the channels shown with the voucher.`,
        `Step 6: receive the renewed licence and check the new expiry date, the activities and the address.`,
      ],
      note: `If you prefer a person to handle it, the same request can be made at an authorised service centre, or we can do it for you and send you the voucher to approve.`,
    },
    {
      h: `Can I renew my trade licence by SMS?`,
      p: `DET introduced an auto renewal service that works by text message. The Government of Dubai Media Office described it in June 2020 and again in February 2021: the owner sends the licence number by SMS to 6969 and receives a link to the payment voucher. DET said this cut the renewal from seven steps and four visits to one step with no paperwork.`,
      list: [
        `According to the announcements, no approval from another authority was needed to complete an auto renewal, with a few exceptions.`,
        `The exceptions named were public taxi transport, limousine, car rental and non-emergency transport, which need approval from the Roads and Transport Authority, and inbound and outbound tour activities, which are regulated by the tourism side of DET.`,
        `Owners were asked to keep their personal data up to date for the service to work.`,
        `In February 2021 the payment channels named were the Smart Dubai payment gateway, the DED Business app, the Aafaq service and certain partner banks.`,
      ],
      note: `These announcements are a few years old, and the channel DET lists today is the Invest in Dubai portal. Use the SMS route only if it still answers for your licence, and treat the voucher you receive as the official statement of what is due.`,
    },
    {
      h: `How much does trade licence renewal cost in Dubai?`,
      p: `There is no single price. The Invest in Dubai service card says licence fees vary with the licence type, the legal form and the activities. What can be said from official texts is this:`,
      list: [
        `Renewal fee in the legal schedule: Executive Council Resolution No. 13 of 2011, on the Dubai Legislation Portal, lists AED 600 for issuing or renewing a licence.`,
        `Some activities have their own line. The same schedule lists AED 3,000 for renewing a contracting, general trading or investment licence.`,
        `Other fees on the voucher. A Media Office statement of April 2026 names several fees collected with new licences and renewals, among them local service fees, accommodation fees, waste management fees and service improvement fees.`,
        `Ejari: AED 177.75 online or AED 220 at a trustee centre, as of December 2026, paid to DLD and not to DET.`,
        `Changes made at renewal: the schedule lists AED 500 for each variation of licence details.`,
      ],
      note: `The schedule dates from 2011 and fees are revised from time to time, so the payment voucher is the figure that counts. Our service fee is separate from the government fees. We send both in one written quotation, and you approve it before anything is paid. If your voucher seems too high, see our page on <a href="/trade-license-reduction-of-payment-voucher-new/">payment voucher reduction</a>.`,
    },
    {
      h: `What is the fine for late trade licence renewal in Dubai?`,
      p: `Fines for DET licences are set by Schedule 2 of the same Executive Council resolution. As published on the Dubai Legislation Portal, it lists:`,
      list: [
        `AED 250 for failing to renew the licence within the prescribed period.`,
        `AED 200 for each month of delay. Part of a month counts as a full month.`,
        `AED 5,000 for carrying on an activity without a licence.`,
        `A fine is doubled if the same violation is repeated within one year, up to a ceiling of AED 100,000.`,
      ],
      note: `Two articles of Law No. 13 of 2011 are also worth knowing. Article 31 allows an amicable settlement: the business applies within two months of the violation and pays at least half of the fine, provided it had no similar violation in the previous year. Article 13 says no licence fees or non-renewal fines are charged where the business has stopped its activity and applied to the department to record that. Fines can change, so the voucher shows what is really due.`,
    },
    {
      h: `What if I do not want to renew this year?`,
      p: `Leaving a licence to expire is the expensive choice, because the monthly fine keeps running. Article 30 of the law also lets the department close a business or revoke a licence that is not renewed when the business has stopped trading, after a notice in a daily newspaper. There are two orderly ways out:`,
      list: [
        `Pause the business. Article 13 lets an owner apply to stop the activity for a period. See <a href="/freeze-your-license/">freezing your licence</a>.`,
        `Close the business. dubai.ae explains that labour cards must be cancelled with the Ministry of Human Resources and Emiratisation first, and that companies need notarised partner decisions and, for commercial companies, a liquidator. See <a href="/trade-license-liquidation-cancellation/">licence cancellation and liquidation</a>.`,
      ],
      note: `dubai.ae lists extra documents for a company whose licence expired more than two years ago, so an old licence is harder to close than a recent one. Decide early.`,
    },
    {
      h: `What should I do after the licence is renewed?`,
      list: [
        `Save the renewed licence and check every line: name, activities, partners, address and expiry date.`,
        `Use your Dubai Unified Licence details. DET gives every Dubai business a unique DUL number and a QR code that can be shown on premises, websites and social media in place of a paper licence. The Media Office reported more than 900,000 DULs issued by November 2025.`,
        `Send the renewed licence to your bank. Several banks are linked to the DUL system, and the Media Office reported over 134,000 business banking profiles updated through it, but your bank may still ask for a copy.`,
        `Check the company's immigration establishment card with GDRFA Dubai. It is a separate document from the licence, so see whether it also needs renewing.`,
        `Note next year's expiry date now, with a reminder two months before it.`,
      ],
    },
    {
      h: `Were any licence fees deferred in 2026?`,
      p: `Yes, for a limited time. On 2 April 2026 the Media Office announced that DET would defer several fees for three months from 1 April 2026, for both new licences and renewals: premium business name fees, licence amendment fees, newspaper announcement fees, local service fees, accommodation fees, waste management fees and service improvement fees. A second support package followed in May 2026, with each authority setting its own timeline.`,
      note: `These measures are temporary and the statements do not say they run into 2027. If your renewal falls in a relief period, the voucher will reflect it. We check the current position for you before you pay.`,
    },
    {
      h: `Common mistakes that delay a renewal`,
      list: [
        `Starting in the last week, when the tenancy contract has not been renewed yet.`,
        `An Ejari certificate that ends before the new licence year begins.`,
        `An approval from another authority that has expired.`,
        `A partner or manager who has left, with the licence never amended.`,
        `An old email address or mobile number on the licence file, so the voucher never arrives.`,
        `Assuming a free zone licence is renewed with DET.`,
        `Paying the voucher without reading it.`,
      ],
    },
    {
      h: `Trade licence renewal checklist`,
      list: [
        `Licence number and expiry date`,
        `Renewed tenancy contract and Ejari certificate for the same premises`,
        `Emirates ID or passport copies of the owner or partners, in case the centre asks for them`,
        `Valid approvals from other authorities, if the activity needs them`,
        `Any amendment decided and its documents ready`,
        `Working email address and UAE mobile number`,
        `Budget for the licence voucher, Ejari and our service fee`,
      ],
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. We are not a government office. For a renewal we check your licence, tenancy contract and approvals, tell you what is missing, submit the request, send you the voucher to approve and deliver the renewed licence. If something has changed, we handle the amendment at the same time, and afterwards our <a href="/company-pro-services/">company PRO services</a> keep the establishment card, labour file and visas in order. The licence is renewed by DET, and no consultant can promise a government decision or a fixed time.`,
    },
    {
      h: `Trade licence renewal in Dubai: frequently asked questions`,
      html: faq([
        [`How long is a Dubai trade licence valid?`, `One year from the date of issue, according to the Invest in Dubai service card for business licences. Dubai Law No. 13 of 2011 also allows a business to request a longer period, up to four years, if the department approves it.`],
        [`When should I renew my trade licence?`, `During the last month before it expires. That is the period set by Article 8 of Dubai Law No. 13 of 2011. Start the tenancy contract and Ejari renewal earlier, about six to eight weeks before the expiry date, so the licence is not held up.`],
        [`Can I renew my Dubai trade licence online?`, `Yes. The Invest in Dubai portal has a "Renew License" page that asks for the licence number or business name, an email address and a UAE mobile number, and then takes you to payment. Authorised service centres offer the same service in person.`],
        [`What is the fine for late renewal?`, `The DET fine schedule on the Dubai Legislation Portal lists AED 250 for not renewing within the prescribed period and AED 200 for each month of delay, with part of a month counted as a full month. Your payment voucher shows the exact amount due.`],
        [`Do I need Ejari to renew a mainland licence?`, `A mainland licence is linked to its premises, and u.ae states that in Dubai the lease must be registered with Ejari. Renew the tenancy contract and Ejari first. Dubai Land Department lists the fee as AED 177.75 online or AED 220 at a trustee centre, as of December 2026.`],
        [`How much does it cost to renew a trade licence in Dubai?`, `It depends on the licence type, legal form and activities. The legal schedule lists AED 600 for the renewal itself, and the voucher adds other government fees. We give you an itemised quotation that separates government fees from our service fee.`],
        [`Can I renew a licence that expired months ago?`, `The fine schedule provides for late renewal: AED 250, plus AED 200 for each month of delay. Dubai law also allows a settlement request within two months of a violation in some cases. If the business has really stopped, freezing or cancelling the licence may be the better choice.`],
        [`Is a free zone licence renewed with DET?`, `No. A free zone company is licensed by its free zone authority, so the renewal, the documents and the fees follow that zone's rules. DET renews licences of businesses on the Dubai mainland.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://dlp.dubai.gov.ae/Legislation%20Reference/2011/Law%20No.%20(13)%20of%202011.html`, `Dubai Legislation Portal: Law No. (13) of 2011 on economic activities in Dubai`],
        [`https://dlp.dubai.gov.ae/Legislation%20Reference/2011/Executive%20Council%20Resolution%20No.%20(13)%20of%202011.html`, `Dubai Legislation Portal: Executive Council Resolution No. (13) of 2011, fees and fines`],
        [`https://app.invest.dubai.ae/kb/KA-09400`, `Invest in Dubai: Request to issue a business licence`],
        [`https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract/`, `Dubai Land Department: Register or renew a tenancy contract (Ejari)`],
        [`https://mediaoffice.ae/en/news/2021/Feb/16-02/6464-licences-auto-renewed-in-January-2021says-Dubai-Economy`, `Government of Dubai Media Office: licence auto renewal by SMS`],
        [`https://www.mediaoffice.ae/en/news/2023/December/11-12/Dubai-Department-of-Economy-and-Tourism-launches-Dubai-Unified-Licence`, `Government of Dubai Media Office: Dubai Unified Licence`],
        [`https://u.ae/en/information-and-services/business/Doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland`, `UAE Government portal: Steps to start a business on the mainland`],
      ]),
    },
  ],
};

export default page;
