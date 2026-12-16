// Rewrites of the old blog posts that brought the most search impressions (Search Console, Aug 2025 to Dec 2026):
// Nol balance, Etisalat (e&) balance, du balance, du Quick Pay, BLS Premium Lounge, Etisalat Quick Pay, Nol recharge.
// The URLs stay the same, so the pages keep their history in Google. Every fact was checked on 16 December 2026
// against the sources listed at the end of each post. Rules, codes and fees change: re-check before editing a fact,
// and change `modified` when you do.

export type PostUpdate = { modified: string; title?: string; excerpt: string; html: string };

const CHECKED = '16 December 2026';

const sources = (links: [string, string][]) =>
  `<h2>Sources</h2><p>Checked on ${CHECKED}. Codes, fees and limits can change, so confirm on the official page before you rely on them.</p><ul>${links
    .map(([href, text]) => `<li><a href="${href}" target="_blank" rel="noopener">${text}</a></li>`)
    .join('')}</ul>`;

const faq = (items: [string, string][]) =>
  `<h2>Frequently asked questions</h2>${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`;

const NOL_BALANCE = '/2024/09/14/how-to-check-nol-card-balance-a-step-by-step-guide/';
const NOL_RECHARGE = '/2024/10/22/nol-card-recharge-online/';
const DU_BALANCE = '/2024/09/13/how-to-check-du-balance/';
const DU_QUICKPAY = '/2024/12/13/du-quick-pay-the-easiest-way-to-pay-your-bills/';
const EAND_BALANCE = '/2024/09/13/how-to-check-etisalat-balance-a-step-by-step-guide/';
const EAND_QUICKPAY = '/2024/10/08/etisalat-quick-pay-a-comprehensive-guide-for-convenient-bill-payments/';

export const POST_UPDATES: Record<string, PostUpdate> = {
  // ---------------------------------------------------------------- Nol card balance
  'how-to-check-nol-card-balance-a-step-by-step-guide': {
    modified: '2026-12-16T12:00:00',
    excerpt:
      'Check your Nol card balance with the 10-digit Nol tag ID on rta.ae or the RTA Dubai app, tap the card on your phone in the nol Pay app, or use a metro ticket machine.',
    html: `
<p><strong>Short answer:</strong> the quickest way to check a Nol card balance is to enter the 10-digit Nol tag ID printed on the card in the "Check nol balance" service on rta.ae or in the RTA Dubai app. If your phone has NFC, the nol Pay app can read the card when you hold it against the back of the phone. You can also tap the card on any ticket vending machine at a metro station.</p>

<h2>Where to find your Nol tag ID</h2>
<p>The Nol tag ID is the 10-digit number printed on the card. You need it for every online balance check and top-up, so it is worth saving it in your phone.</p>

<h2>4 ways to check your Nol card balance</h2>
<h3>1. RTA website (no app needed)</h3>
<ol>
<li>Go to rta.ae and open the "Check nol balance" service.</li>
<li>Enter your 10-digit Nol tag ID.</li>
<li>Your current balance appears on screen.</li>
</ol>

<h3>2. RTA Dubai app</h3>
<ol>
<li>Install the RTA Dubai app from the App Store or Google Play.</li>
<li>Open the Public Transport section and choose "Check nol balance".</li>
<li>Enter the Nol tag ID to see the balance.</li>
</ol>

<h3>3. nol Pay app (phones with NFC)</h3>
<ol>
<li>Install the nol Pay app and turn on NFC.</li>
<li>Hold the Nol card against the back of the phone.</li>
<li>The app shows the balance, and you can top up from the same screen.</li>
</ol>

<h3>4. Ticket vending machine at a metro station</h3>
<p>Place the card on the machine's reader and the balance is shown on the screen. You can top up there too (see the rules below).</p>

<h2>How much balance you need to travel</h2>
<table>
<thead><tr><th>Rule</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Minimum balance to start a journey</td><td>AED 7.50</td></tr>
<tr><td>Recommended for a metro round trip on a Silver card</td><td>AED 15</td></tr>
<tr><td>Recommended for a metro round trip on a Gold card</td><td>AED 30</td></tr>
</tbody>
</table>

<h2>Topping up after you check</h2>
<ul>
<li><strong>Metro ticket vending machines:</strong> minimum top-up of AED 20 per card since 1 March 2025.</li>
<li><strong>Metro ticket offices:</strong> minimum top-up of AED 50.</li>
<li><strong>Less than AED 20:</strong> use the nol Pay app, solar top-up machines at selected bus stops, Zoom stores or the ticket machines at tram stations.</li>
<li><strong>Online:</strong> rta.ae, the RTA Dubai app and nol Pay all accept card payments. A top-up on the website must be activated by tapping the card at a metro gate, parking meter or top-up machine; a top-up made in nol Pay by holding the card to the phone does not need activation.</li>
</ul>
<p>Full steps are in our guide to <a href="${NOL_RECHARGE}">Nol card recharge online</a>.</p>

${faq([
  ['Can I check my Nol balance without the card?', 'Yes, if you have the 10-digit Nol tag ID. Enter it on rta.ae or in the RTA Dubai app. The nol Pay app needs the physical card against the phone.'],
  ['Is checking the balance free?', 'Yes. Checking on rta.ae, in the RTA apps or at a ticket machine costs nothing.'],
  ['Why does my balance not show my online top-up?', 'A top-up made on the website stays pending until you tap the card at a metro gate, parking meter or top-up machine. After that, the new balance shows.'],
  ['Can I check the balance of a Red ticket?', 'Yes, at a ticket machine. The Red ticket is a paper ticket and cannot be topped up online.'],
])}

${sources([
  ['https://www.rta.ae/links/rail/metro-minimum-nol-top-up-en.pdf', 'RTA: minimum AED 20 top-up at metro ticket machines from 1 March 2025'],
  ['https://emirates247.com/uae/rta-dubai-sets-minimum-nol-card-top-up-at-aed-20-via-ticket-machines-2025-02-26-1.738041', 'Emirates 24|7: RTA minimum top-up and round-trip balance (Feb 2025)'],
  ['https://gulfnews.com/living-in-uae/transport/top-up-your-nol-card-in-minutes-dubais-public-transport-made-easy-1.1674478293147', 'Gulf News: check and top up a Nol card online'],
  ['https://www.rta.ae', 'Roads and Transport Authority (RTA) Dubai'],
])}`,
  },

  // ---------------------------------------------------------------- Nol recharge
  'nol-card-recharge-online': {
    modified: '2026-12-16T12:00:00',
    excerpt:
      'Recharge a Nol card online with the nol Pay app, rta.ae, the RTA Dubai app or S’hail, up to AED 150 a time. Metro ticket machines need at least AED 20.',
    html: `
<p><strong>Short answer:</strong> you can recharge a Nol card online with the nol Pay app, on rta.ae, in the RTA Dubai app or in the S’hail app, paying by bank card (Apple Pay and Samsung Pay work in the apps). Online top-ups go up to AED 150 at a time. At metro ticket machines the minimum is AED 20, and at metro ticket offices it is AED 50.</p>

<h2>Ways to recharge your Nol card</h2>
<table>
<thead><tr><th>Where</th><th>Minimum</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>nol Pay app</td><td>Below AED 20 allowed</td><td>Hold the card to an NFC phone; no activation needed</td></tr>
<tr><td>rta.ae, RTA Dubai app, S’hail app</td><td>Shown on screen</td><td>Up to AED 150 a time; activate the top-up by tapping the card</td></tr>
<tr><td>Metro ticket vending machine</td><td>AED 20</td><td>Since 1 March 2025</td></tr>
<tr><td>Metro ticket office</td><td>AED 50</td><td>Staffed counters</td></tr>
<tr><td>Solar top-up machines (selected bus stops), tram station machines, Zoom stores</td><td>Below AED 20 allowed</td><td>Good for small top-ups</td></tr>
</tbody>
</table>

<h2>How to recharge with the nol Pay app</h2>
<ol>
<li>Install nol Pay and turn on NFC on your phone.</li>
<li>Tap "Top-up nol card" and hold the card against the back of the phone until the app reads it.</li>
<li>Choose the amount and pay by card, Apple Pay or Samsung Pay.</li>
<li>The new balance is written to the card straight away, so there is nothing to activate.</li>
</ol>

<h2>How to recharge on rta.ae or in the RTA Dubai app</h2>
<ol>
<li>Open the Nol top-up service and enter your 10-digit Nol tag ID.</li>
<li>Choose the amount and pay by debit or credit card.</li>
<li>Activate the top-up: tap the card at a metro gate, parking meter or top-up machine. Until you do, the amount stays pending.</li>
</ol>

<h2>Which Nol cards can be recharged</h2>
<ul>
<li><strong>Silver:</strong> AED 25, including AED 19 of travel credit. Can be recharged online.</li>
<li><strong>Gold:</strong> for Gold class on the metro. Can be recharged online.</li>
<li><strong>Blue (personal):</strong> AED 70 with AED 20 of credit, valid for 5 years, carries your name and suits discounts for students and seniors.</li>
<li><strong>Red ticket:</strong> a paper ticket for occasional trips. It cannot be recharged online.</li>
</ul>
<p>Not sure how much is on the card? See <a href="${NOL_BALANCE}">how to check your Nol card balance</a>.</p>

${faq([
  ['What is the minimum Nol top-up in 2026?', 'AED 20 at metro ticket vending machines (since 1 March 2025) and AED 50 at metro ticket offices. For less than AED 20, use nol Pay, solar top-up machines, Zoom stores or tram station machines.'],
  ['Why is my online top-up not showing?', 'Top-ups on rta.ae and in the RTA Dubai app must be activated by tapping the card at a metro gate, parking meter or top-up machine. Top-ups in nol Pay with the card held to the phone do not need this.'],
  ['What is the most I can add online?', 'AED 150 per online top-up.'],
  ['How much balance do I need to travel?', 'At least AED 7.50 to start a journey. RTA advises AED 15 on a Silver card and AED 30 on a Gold card for a metro round trip.'],
])}

${sources([
  ['https://www.rta.ae/links/rail/metro-minimum-nol-top-up-en.pdf', 'RTA: minimum top-up at metro ticket machines and cheaper alternatives'],
  ['https://emirates247.com/uae/rta-dubai-sets-minimum-nol-card-top-up-at-aed-20-via-ticket-machines-2025-02-26-1.738041', 'Emirates 24|7: AED 20 machines, AED 50 ticket offices, round-trip balance'],
  ['https://gulfnews.com/living-in-uae/transport/dubai-11-easy-ways-to-top-up-your-rta-nol-card-1.1701872937815', 'Gulf News: ways to top up a Nol card'],
  ['https://gulfnews.com/living-in-uae/transport/top-up-your-nol-card-in-minutes-dubais-public-transport-made-easy-1.1674478293147', 'Gulf News: nol Pay top-ups need no activation; Red ticket not rechargeable online'],
])}`,
  },

  // ---------------------------------------------------------------- du balance
  'how-to-check-du-balance': {
    modified: '2026-12-16T12:00:00',
    excerpt: 'Dial *135# (free) to check your du prepaid balance. You can also call 135, or see credit, data and bills in the du app and on My Account at du.ae.',
    html: `
<p><strong>Short answer:</strong> dial <strong>*135#</strong> from your du number. It is free, and the menu shows your prepaid credit and lets you check data, recharge and buy bundles. You can also call 135, or open the du app or My Account on du.ae to see credit, data and bills.</p>

<h2>Ways to check your du balance</h2>
<table>
<thead><tr><th>Method</th><th>Prepaid</th><th>Postpaid</th><th>Internet needed</th></tr></thead>
<tbody>
<tr><td>Dial *135#</td><td>Yes</td><td>-</td><td>No</td></tr>
<tr><td>Call 135 and follow the voice menu</td><td>Yes</td><td>-</td><td>No</td></tr>
<tr><td>du app</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>My Account on du.ae</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
</tbody>
</table>

<h2>Check du prepaid balance with *135#</h2>
<ol>
<li>Open the phone dialer on your du line.</li>
<li>Dial <strong>*135#</strong> and press call.</li>
<li>Choose the balance option from the menu. The same menu lets you recharge and buy data bundles.</li>
</ol>
<p>du introduced *135# as a single free menu for prepaid self-services, so you do not need to remember separate codes.</p>

<h2>Check your balance or bill in the du app</h2>
<ol>
<li>Install the du app from the App Store or Google Play.</li>
<li>Sign in with your du mobile number.</li>
<li>The home screen shows your credit or bill, data left and plan validity.</li>
</ol>
<p>Postpaid customers see the current bill and usage in the app or in My Account on du.ae.</p>

<h2>Low on credit? Recharge or pay</h2>
<ul>
<li><strong>Prepaid:</strong> use Quick Recharge at du.ae/qr, enter your number and the amount, and pay by card. You can also recharge in the du app or through *135#.</li>
<li><strong>Postpaid:</strong> pay without logging in using <a href="${DU_QUICKPAY}">du Quick Pay</a>.</li>
</ul>

${faq([
  ['What is the du balance check code?', '*135#. It is free and works without mobile data.'],
  ['How do I check my du data balance?', 'Dial *135# and choose the data option, or open the du app, which shows data left and when it expires.'],
  ['Is there a du number to call for my balance?', 'Yes, call 135 and follow the voice menu.'],
  ['How do postpaid customers check their bill?', 'In the du app or in My Account on du.ae. You can pay it there or with du Quick Pay.'],
])}

${sources([
  ['https://gulfnews.com/business/du-offers-prepaid-customers-a-one-stop-shop-of-self-services-1.1815914', 'Gulf News: du launches the free *135# self-service menu'],
  ['https://gulfnews.com/living-in-uae/telephone-internet/how-to-check-balance-on-your-prepaid-number-in-the-uae-1.1679064001237', 'Gulf News: check and top up prepaid balance (du Quick Recharge at du.ae/qr)'],
  ['https://www.du.ae', 'du (Emirates Integrated Telecommunications Company)'],
])}`,
  },

  // ---------------------------------------------------------------- e& (Etisalat) balance
  'how-to-check-etisalat-balance-a-step-by-step-guide': {
    modified: '2026-12-16T12:00:00',
    excerpt: 'Dial *121# or call 121 to check your Etisalat (e&) prepaid balance. Postpaid bills and usage are in the e& UAE app and e& Self-Care.',
    html: `
<p><strong>Short answer:</strong> on an Etisalat by e& prepaid line, dial <strong>*121#</strong> or call <strong>121</strong> to hear or see your credit balance. You can also open the e& UAE app or e& Self-Care, which show credit, data and bills for prepaid and postpaid lines.</p>
<p>Etisalat now trades as e& (etisalat and), but the codes and the etisalat.ae website still work.</p>

<h2>Ways to check your e& balance</h2>
<table>
<thead><tr><th>Method</th><th>Prepaid</th><th>Postpaid</th><th>Internet needed</th></tr></thead>
<tbody>
<tr><td>Dial *121#</td><td>Yes</td><td>-</td><td>No</td></tr>
<tr><td>Call 121</td><td>Yes</td><td>-</td><td>No</td></tr>
<tr><td>e& UAE app</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>e& Self-Care on etisalat.ae</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
</tbody>
</table>

<h2>Check e& prepaid balance with *121#</h2>
<ol>
<li>Open the dialer on your e& line.</li>
<li>Dial <strong>*121#</strong> and press call.</li>
<li>Your balance appears on screen within seconds.</li>
</ol>
<p>Other useful prepaid codes listed by e&: <strong>*101#</strong> for prepaid offers and <strong>*050#</strong> for the Deal of the Day.</p>

<h2>Check your balance or bill in the e& UAE app</h2>
<ol>
<li>Install the e& UAE app from the App Store or Google Play.</li>
<li>Log in with your account number, username or UAE PASS. You can link several e& numbers to one login.</li>
<li>The app shows credit, data and minutes used, recharge history and any bill due.</li>
</ol>

<h2>Low on credit? Recharge or pay</h2>
<ul>
<li>Recharge or pay a bill without logging in on <a href="${EAND_QUICKPAY}">Etisalat Quick Pay</a> (etisalat.ae/quickpay).</li>
</ul>

${faq([
  ['What is the Etisalat balance check code?', '*121# for prepaid lines. You can also call 121.'],
  ['How do postpaid customers check their bill?', 'In the e& UAE app or e& Self-Care on etisalat.ae, which show the amount due and usage.'],
  ['Is Etisalat the same as e&?', 'Yes. Etisalat rebranded as e& (etisalat and); mobile services carry the name "Etisalat by e&".'],
  ['Does checking my balance cost anything?', 'Dialling *121# to check your balance is free.'],
])}

${sources([
  ['https://www.etisalat.ae/en/sas/mobile/plans/important-to-know/wasel-prepaid-line.html', 'e&: Wasel prepaid line, how to manage your account (*121#, *101#, *050#)'],
  ['https://www.etisalat.ae/en/sas/mobile/plans/terms-and-conditions/wasel-prepaid-line.html', 'e&: Wasel prepaid terms (check credit by calling 121 or dialling *121#)'],
  ['https://apps.apple.com/ae/app/e-uae/id866147547', 'e& UAE app (App Store)'],
])}`,
  },

  // ---------------------------------------------------------------- du Quick Pay
  'du-quick-pay-the-easiest-way-to-pay-your-bills': {
    modified: '2026-12-16T12:00:00',
    excerpt: 'Pay a du bill without logging in: open Quick Pay on du.ae, enter your mobile or account number, choose the amount and pay by card. Prepaid lines use Quick Recharge.',
    html: `
<p><strong>Short answer:</strong> du Quick Pay lets you pay a du bill without an account or password. Open <strong>Quick Pay</strong> at the top of du.ae, enter the mobile or account number, check the amount due, pay all or part of it, and pay by card. To add credit to a prepaid line instead, use Quick Recharge at du.ae/qr.</p>

<h2>How to pay with du Quick Pay</h2>
<ol>
<li>Go to du.ae. Make sure "Consumer" (not "Business") is selected at the top, then click <strong>Quick Pay</strong>.</li>
<li>Enter the du mobile number or account number.</li>
<li>Check the bill details and the amount due.</li>
<li>Enter the amount to pay. You can pay the full bill or part of it.</li>
<li>Pay by Visa or Mastercard and keep the confirmation.</li>
</ol>

<h2>Quick Pay, Quick Recharge or the du app?</h2>
<table>
<thead><tr><th>Option</th><th>Best for</th><th>Login needed</th></tr></thead>
<tbody>
<tr><td>Quick Pay on du.ae</td><td>Paying a postpaid mobile or home bill once, for yourself or someone else</td><td>No</td></tr>
<tr><td>Quick Recharge at du.ae/qr</td><td>Adding credit to a prepaid number</td><td>No</td></tr>
<tr><td>du app</td><td>Regular payments, bill history, Apple Pay, managing several lines</td><td>Yes</td></tr>
<tr><td>Bank app or bill-payment app</td><td>Paying alongside your other bills</td><td>Bank login</td></tr>
</tbody>
</table>
<p>Quick Pay is the fastest choice for a single payment, but it does not keep a history. If you pay every month, the du app shows past bills and payments.</p>

<h2>Tips</h2>
<ul>
<li>Have the number of the line you are paying for ready. You can pay a friend's or family member's bill the same way.</li>
<li>Pay before the due date so services are not interrupted.</li>
<li>Check your credit or bill first: see <a href="${DU_BALANCE}">how to check your du balance</a>.</li>
</ul>

${faq([
  ['Do I need a du account to use Quick Pay?', 'No. You only need the mobile or account number of the line you are paying for.'],
  ['Can I pay only part of my du bill?', 'Yes. Quick Pay lets you enter the amount, so you can pay all of the bill or part of it.'],
  ['Can I pay someone else’s du bill?', 'Yes. Enter their du number or account number and pay with your card.'],
  ['How do I top up a prepaid du number?', 'Use Quick Recharge at du.ae/qr, the du app or the *135# menu.'],
])}

${sources([
  ['https://khaleejtimes.com/life-and-living/du-quick-pay-etisalat-autopay-explained-how-to-settle-uae-phone-bills', 'Khaleej Times: du Quick Pay explained'],
  ['https://www.propertyfinder.ae/blog/du-wifi-payment/', 'Property Finder: how to pay a du bill online'],
  ['https://gulfnews.com/living-in-uae/telephone-internet/how-to-check-balance-on-your-prepaid-number-in-the-uae-1.1679064001237', 'Gulf News: du Quick Recharge (du.ae/qr)'],
  ['https://www.du.ae', 'du'],
])}`,
  },

  // ---------------------------------------------------------------- Etisalat Quick Pay
  'etisalat-quick-pay-a-comprehensive-guide-for-convenient-bill-payments': {
    modified: '2026-12-16T12:00:00',
    excerpt:
      'Pay an Etisalat (e&) mobile, landline or eLife bill without logging in at etisalat.ae/quickpay. Enter the number, choose full or part payment and pay by card.',
    html: `
<p><strong>Short answer:</strong> go to <strong>etisalat.ae/quickpay</strong>, enter your mobile, landline or eLife account number, and the amount due is shown. Pay the full bill or a smaller amount by credit or debit card. No login is needed. The same page also recharges prepaid numbers.</p>

<h2>How to pay with Etisalat Quick Pay</h2>
<ol>
<li>Open etisalat.ae/quickpay (or "Quick Pay and Recharge" on etisalat.ae).</li>
<li>Choose <strong>Pay bill</strong> or <strong>Recharge</strong>.</li>
<li>Enter the mobile, landline or eLife account number.</li>
<li>Check the amount due, then pay it in full or enter the amount you want to pay.</li>
<li>Pay by credit or debit card and keep the confirmation.</li>
</ol>

<h2>Other ways to pay an e& bill</h2>
<table>
<thead><tr><th>Option</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Quick Pay (etisalat.ae/quickpay)</td><td>One-off payments with no login, including for someone else's line</td></tr>
<tr><td>e& UAE app</td><td>Seeing bills and usage, paying several numbers in one place, login with UAE PASS</td></tr>
<tr><td>Autopay</td><td>Paying automatically on the due date. It is free: register a card in e& Self-Care (etisalat.ae/online) and set up Autopay for mobile, landline, eLife or Wasel recharge</td></tr>
<tr><td>e& money app</td><td>Paying e& and other bills, such as DEWA, from one wallet</td></tr>
</tbody>
</table>

<h2>Tips</h2>
<ul>
<li>Not sure what you owe or how much credit you have? See <a href="${EAND_BALANCE}">how to check your Etisalat balance</a>.</li>
<li>If you pay every month, Autopay saves you from late payments.</li>
</ul>

${faq([
  ['Do I need to log in to use Etisalat Quick Pay?', 'No. Enter the mobile, landline or eLife number and pay by card.'],
  ['Can I pay part of my Etisalat bill?', 'Yes. You can pay the full amount shown or enter a smaller amount.'],
  ['Which bills can I pay with Quick Pay?', 'Mobile, landline and eLife bills, and you can recharge prepaid numbers on the same page.'],
  ['Is Autopay free?', 'Yes, e& does not charge for Autopay.'],
])}

${sources([
  ['https://etisalat.ae/en/c/convenient-ways-to-pay.jsp', 'e&: convenient ways to pay (Quick Pay for mobile, landline and eLife)'],
  ['https://prodnew.etisalat.ae/en/c/autopay.html', 'e&: Autopay is free of charge'],
  ['https://www.etisalat.ae/en/c/autopay.jsp', 'e&: how to set up Autopay'],
  ['https://khaleejtimes.com/life-and-living/du-quick-pay-etisalat-autopay-explained-how-to-settle-uae-phone-bills', 'Khaleej Times: paying the full or a specific amount on Quick Pay'],
  ['https://bayut.com/mybayut/pay-dewa-bill-etisalat-e-money-app', 'Bayut: paying DEWA with the e& money app'],
])}`,
  },

  // ---------------------------------------------------------------- BLS Premium Lounge
  'bls-international-visa-passport-services-premium-lounge-a-complete-guide': {
    modified: '2026-12-16T12:00:00',
    title: 'BLS Premium Lounge in the UAE: What Changed in 2026',
    excerpt:
      'BLS no longer handles Indian passports and visas in the UAE: Al Hind took over in July 2026, with no paid premium service. BLS still runs the Spain visa centre and its Premium Lounge.',
    html: `
<p><strong>Short answer:</strong> if you are an Indian national in the UAE, the BLS Premium Lounge is no longer an option. The Embassy of India replaced BLS International with Al Hind Tours &amp; Travels, which has handled Indian passport, visa and attestation applications at 16 centres across the UAE since 22 July 2026. Al Hind charges one AED 19 service fee and has dropped the paid premium tier. BLS still runs the <strong>Spain</strong> visa application centre in the UAE, which has its own Premium Lounge in Dubai.</p>

<h2>What the BLS Premium Lounge was</h2>
<p>For years BLS International collected Indian passport and visa applications in the UAE and ran Premium Lounges in Dubai and Abu Dhabi. The lounge offered a private waiting area and personal assistance for an extra fee (about AED 236 including VAT). It was never a fast track: BLS itself stated that lounge applications were processed by the Embassy and Consulate in the normal way, the same as any other application.</p>

<h2>What changed in 2026 for Indian passports and visas</h2>
<table>
<thead><tr><th>Date</th><th>Change</th></tr></thead>
<tbody>
<tr><td>End of June 2026</td><td>BLS International and SGIVS Global stop taking new applications</td></tr>
<tr><td>1 July 2026</td><td>Revised Government of India passport fees take effect</td></tr>
<tr><td>22 July 2026</td><td>Al Hind Tours &amp; Travels LLC opens 16 Indian Consular Application Centres (ICACs) across the UAE</td></tr>
</tbody>
</table>
<ul>
<li><strong>Appointments:</strong> book online at consularsevainuae.com. New slots are released twice a day, at 9am and 9pm.</li>
<li><strong>Service charge:</strong> AED 19 including VAT, on top of the Government of India fee. It covers form filling, photos, typing, photocopies and domestic courier.</li>
<li><strong>No premium tier:</strong> Al Hind has not offered a paid premium lounge. Every applicant pays the same service charge.</li>
<li><strong>Not at the Embassy:</strong> the Embassy in Abu Dhabi and the Consulate in Dubai no longer accept regular applications at their own premises.</li>
</ul>

<h2>BLS Premium Lounge for Spain visas</h2>
<p>BLS International is still the authorised service provider for Spanish visa applications in the UAE. Its Dubai centre is in I Rise Tower, Barsha Heights (Tecom), and the Premium Lounge for Spain visas is on the 9th floor of the same tower. There is also a Spain visa centre in Abu Dhabi.</p>
<p>Since July 2026, Spain visa appointments must be booked by the applicant. BLS does not accept appointments booked through agents or other third parties, so book your own slot on the official BLS Spain website.</p>

<h2>How Efficient Group of Companies can help</h2>
<p>We do not book embassy or visa-centre appointments for you, and nobody can speed up a decision. We can check your documents against the official checklist before your appointment, and help with translation, attestation and UAE paperwork. See our <a href="/schengen-visa/">Schengen visa</a> and <a href="/india-visa/">India visa</a> pages, or contact us on WhatsApp.</p>

${faq([
  ['Does BLS still handle Indian passport renewal in Dubai?', 'No. Since 22 July 2026, Indian passport, visa and attestation services in the UAE are handled by Al Hind Tours & Travels at 16 Indian Consular Application Centres.'],
  ['Is there a premium lounge for Indian passports now?', 'Al Hind has not offered a paid premium service. Every applicant pays the same AED 19 service charge on top of the government fee.'],
  ['Did the BLS Premium Lounge make passports faster?', 'No. BLS stated that Premium Lounge applications were processed in the normal way by the Embassy and Consulate.'],
  ['Where is the BLS Spain Premium Lounge in Dubai?', 'In I Rise Tower, Barsha Heights (Tecom), on the 9th floor. Appointments must be booked by the applicant, not by an agent.'],
])}

${sources([
  ['https://www.indembassyuae.gov.in/section/press-releases/outsourcing-of-indian-consular-passport-visa-and-attestation-services-in-uae6/', 'Embassy of India, Abu Dhabi: outsourcing of consular, passport, visa and attestation services (AED 19 charge)'],
  ['https://gulfnews.com/uae/al-hind-to-take-over-indian-passport-and-visa-services-in-uae-from-july-1-1.500580489', 'Gulf News: Al Hind takes over from BLS and SGIVS'],
  ['https://www.gulftoday.ae/news/2026/07/21/indian-passport-visa-and-attestation-services-shift-to-al-hind-centres-across-uae-from-july-22', 'Gulf Today: 16 ICACs from 22 July 2026, consularsevainuae.com'],
  ['https://www.khaleejtimes.com/uae/alhind-fast-track-services-indian-passport-consular-services', 'Khaleej Times: Al Hind removes premium services'],
  ['https://www.blsinternational.com/india/uae/passport/passport-premium-l-services.php', 'BLS International: Premium Lounge was not a fast-track service'],
  ['https://www.khaleejtimes.com/visa-and-immigration-in-uae/bls-new-spain-self-book-visa-appointment-system-uae-residents', 'Khaleej Times: Spain visa appointments must be self-booked (July 2026)'],
  ['https://uae.blsspainvisa.com/contact.php', 'BLS Spain Visa Application Centre UAE: centres and Premium Lounge'],
])}`,
  },
};
