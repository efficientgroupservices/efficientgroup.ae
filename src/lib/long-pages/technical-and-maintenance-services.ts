// Technical and maintenance services in Dubai (long service page, 2,000+ words). Written 21 Dec 2026 from official pages opened that day:
//   Dubai Legislation Portal (dlp.dubai.gov.ae): Law No. (26) of 2007 Regulating the Relationship between Landlords and Tenants
//     in the Emirate of Dubai, Articles 16 to 23; Law No. (6) of 2019 Concerning Ownership of Jointly Owned Real Property,
//     Articles 2, 7, 9, 18, 25, 30, 39 and 40.
//   Dubai Land Department tenancy guide (dubailand.gov.ae) and u.ae "Leasing a property in the UAE" (updated 27 Oct 2026).
//   Government of Dubai Media Office: "Dubai Municipality launches new service for building self-maintenance permit request" (13 Aug 2023)
//     and "Dubai Municipality launches 'Safe Water for a Healthy Community' initiative" (5 Mar 2025).
//   DEWA: Regulations for Electrical Installations, 2017 Edition (clauses 1.2, 1.4, 1.7, 1.12, 1.13, 1.14);
//     "Enrolment of Consultants & Contractors" (last update 5 Feb 2025); "Set your AC to 24°C" (last update 13 Feb 2024);
//     "Electrical Appliances" (last update 16 May 2026); conservation booklet "General tips".
//   Dubai Municipality: Private Swimming Pools Safety Guidelines DM-HSD-GU80-PRSPS2 (issue date 14 Jan 2020);
//     Public Health Pest Control Section page (modified 11 Nov 2026).
//   u.ae "Fire safety" (updated 1 Oct 2026); MOHRE "The Midday Break" guidance page.
// Not confirmed on an official page in this run, so not stated: Dubai Municipality's indoor air quality, mould and drinking-water
//   tank guidelines (the PDF links did not open today), any official price for a repair, and a list of works that need a municipal permit.
// Figures are "as of December 2026".

import { faq, sources } from './faq';
import type { LongPage } from './index';

const page: LongPage = {
  reviewed: '2026-12-21',
  lead: `Technical and maintenance services in Dubai cover the repair and upkeep work a home, office or building needs: electrical maintenance, plumbing, air conditioning repair, carpentry, swimming pool repair and apartment cleaning. Efficient Group of Companies arranges these jobs for tenants, landlords and businesses, together with our partner technical services companies. Before any work starts, it helps to know who is responsible for the repair under Dubai law and which jobs need an approved contractor.`,
  sections: [
    {
      h: `Technical and maintenance services in Dubai: the short answer`,
      p: `The main rules that decide who does a repair, who pays and how it must be done, with their official sources, as of December 2026:`,
      list: [
        `Rented property: unless the lease says otherwise, the landlord is responsible for maintenance and for repairing defects that affect the tenant's use (Dubai Law No. 26 of 2007, Article 16).`,
        `Tenant's limits: a tenant may not make changes or carry out restoration or maintenance works without the landlord's permission and any licences the authorities require (Article 19).`,
        `Electrical work: DEWA's regulations require electrical contractors to be enrolled with DEWA, and a consumer may not extend or alter an installation without DEWA's prior approval.`,
        `Air conditioning: DEWA recommends a thermostat setting of 24°C or higher and cleaning AC filters at least once a month in summer.`,
        `Water tanks: Dubai Municipality advises cleaning and disinfecting water tanks and plumbing systems at least every six months, using companies it has approved.`,
        `Villa pools: Dubai Municipality's guideline sets a barrier of at least 1.20 m and daily water tests before use.`,
        `Price: there is no official price for a repair. We inspect or review photos first and send a written quotation.`,
      ],
    },
    {
      h: `Which technical and maintenance services do we provide?`,
      p: `These are the six services this page has always listed, with typical requests for each. Some jobs are carried out by our <a href="/partners/">partner companies in the UAE</a>, which are technical services companies.`,
      list: [
        `Electrical maintenance: fault finding, replacing switches, sockets, lights and breakers, and maintenance of existing installations.`,
        `Plumbing services: leaks, blocked drains, taps, mixers, water heaters, pumps and sanitary fittings.`,
        `Air conditioning repair: units that do not cool, water dripping from units, noisy units, filter cleaning and routine servicing.`,
        `Carpentry services: doors, locks, hinges, cupboards, shelves and small joinery repairs.`,
        `Swimming pool repair: pumps, filters, leaks and help with keeping the water within Dubai Municipality's limits.`,
        `Apartment cleaning: regular cleaning, deep cleaning and cleaning before handing a property back to the landlord.`,
      ],
      note: `If you need workers rather than a finished job, for example technicians or cleaners placed on your site for some months, see our <a href="/manpower-supplier-in-uae/">manpower recruitment and supply</a> service.`,
    },
    {
      h: `Who needs a maintenance company?`,
      list: [
        `Tenants who have a fault at home and have agreed with the landlord who will repair it.`,
        `Landlords who must keep a rented flat or villa in working order during the lease.`,
        `Owners who live in their own property and want regular upkeep.`,
        `Offices, shops and warehouses that need repairs done without stopping the business.`,
        `Tenants who are moving out and must return the property in the condition they received it.`,
        `Building owners and managers who need trades for the units or areas they are responsible for.`,
      ],
    },
    {
      h: `Who pays for repairs in a rented property in Dubai: landlord or tenant?`,
      p: `Start with the tenancy contract, because the law lets the two sides agree their own split. Where the contract is silent, Dubai Law No. 26 of 2007 applies. In plain words:`,
      list: [
        `Article 16: unless the parties agree otherwise, the landlord is responsible during the lease for maintenance works and for repairing defects or damage that affect the tenant's intended use of the property.`,
        `Article 17: the landlord may not make changes that stop the tenant from using the property fully, and is responsible for defects and wear that are not the tenant's fault.`,
        `Article 19: the tenant must look after the property as an ordinary person would look after their own, and may not make changes or carry out restoration or maintenance works without the landlord's permission and the required licences.`,
        `Article 20: the landlord may take a security deposit to make sure the property is maintained at the end of the lease, and must refund it, or what remains of it, when the lease ends.`,
        `Article 21: at the end of the lease the tenant returns the property in the condition received, except for ordinary wear and tear or damage beyond the tenant's control.`,
        `Article 23: unless agreed otherwise, the tenant may not remove improvements made to the property when leaving.`,
      ],
      note: `The Dubai Land Department's tenancy guide adds a practical point for lease registration: the party responsible for maintenance should be identified, so look for the maintenance clause in your contract. According to u.ae, rental disputes in Dubai go to the Rental Disputes Centre of the Dubai Land Department. If your lease is not registered yet, see our <a href="/ejari/">Ejari registration</a> page.`,
    },
    {
      h: `In an apartment building, what is mine to repair and what belongs to the building?`,
      p: `In a jointly owned building the answer depends on whether the faulty part serves only your unit. Dubai Law No. 6 of 2019 draws the line:`,
      list: [
        `Your unit includes the equipment, fixtures and internal connections that serve the unit (Article 9).`,
        `Common parts include heating and cooling systems, AC systems, ventilation ducts, pipes and wiring that serve more than one unit (Article 7).`,
        `Common parts are managed, maintained and repaired by the developer or by a management company, depending on the category of the project (Article 18).`,
        `Owners pay annual service charges in proportion to the area of their unit, and the charges fund the maintenance and repair of the common parts (Articles 25 and 30).`,
        `Substantial alterations to a unit's structure or external appearance need the approval of the master developer, the Dubai Land Department and the competent authority (Article 39).`,
      ],
      note: `So a leaking tap inside your flat is a job for you or your landlord, while a fault in a shared chilled-water line or a riser is a matter for the building management. When you send us a request, tell us which it is, or send photos and we will tell you whom to contact.`,
    },
    {
      h: `Is the developer still responsible for defects in a new property?`,
      p: `Possibly. Under Article 40 of Law No. 6 of 2019, the developer of a jointly owned property stays liable for defects in the structural parts for ten years from the completion certificate. For defective installations, such as mechanical, electrical, sanitary and sewerage installations, the developer is liable for one year from the date the unit is handed over to the owner. If your property is inside these periods, report the defect to the developer in writing before you pay anyone else to repair it.`,
    },
    {
      h: `Do I need a permit or approval for maintenance work?`,
      p: `Ordinary repairs inside a property normally need agreement between the people involved, not a government permit. The points to check:`,
      list: [
        `Basic maintenance and painting: when Dubai Municipality launched its Building Self-Maintenance Permit in August 2023, it said the service removes the need for permits for basic maintenance and painting tasks.`,
        `Structural repairs: through the same service, landowners, contracting companies and engineering consultants can request a self-maintenance permit for repairing structural deficiencies in the Dubai Building Permit System. Structural work is not a handyman job.`,
        `Tenants: the landlord's permission comes first (Article 19). Where decoration or other works need official approvals, the landlord must provide the approvals the tenant needs, as long as the works do not affect the structure (Article 18).`,
        `Apartments and communities: ask the building management before booking whether it has its own permit and timing rules for contractors.`,
        `Electrical changes: additions and alterations to the installation need DEWA's prior approval, as explained below.`,
      ],
    },
    {
      h: `What are the rules for electrical maintenance in Dubai?`,
      p: `Electricity is the one trade where the rules are strict even for small jobs. DEWA's Regulations for Electrical Installations (2017 edition) say:`,
      list: [
        `Electrical contractors must be enrolled with DEWA to carry out electrical installation works in Dubai (clause 1.4). DEWA lists the enrolment itself as free of charge, done online, with a delivery time of five working days.`,
        `Technical details of any new or additional electrical installation are submitted to DEWA for prior approval (clause 1.7).`,
        `A consumer may not make extensions or alterations to the installation without DEWA's prior approval (clause 1.14).`,
        `Socket outlets rated 20 A or less need additional protection by an RCD or ELCB of not more than 30 mA (clause 1.12).`,
        `Industrial and commercial installations are inspected at least every two years by an independent consultant or contractor (clause 1.13). The regulations do not fix an interval for homes.`,
        `The supply in Dubai is 230/400 V at 50 Hz, so imported appliances and fittings must suit it (clause 1.2).`,
      ],
      note: `In practice: replacing a faulty switch or light is maintenance, but adding circuits, moving the distribution board or increasing the load is an alteration that goes through a DEWA-enrolled contractor. If a breaker trips again and again, do not fit a bigger one. Have the circuit checked.`,
    },
    {
      h: `How should I look after my air conditioning?`,
      p: `DEWA's advice on air conditioning is simple, and it saves electricity as well as repairs:`,
      list: [
        `Keep the thermostat at 24°C or higher. Each degree higher can save up to 5% of AC consumption.`,
        `Clean the AC filters regularly, and at least once a month during summer.`,
        `Close windows and doors when the AC is on, and seal gaps around them.`,
        `Use curtains or shades on sun-facing windows, and fans where they are enough.`,
        `If the AC or the vents show unusual performance, odd smells or smoke, switch the unit off and call a technician.`,
        `DEWA puts the optimal lifetime of an AC at ten years, and says replacing an old unit with a 4- or 5-star rated one can save up to 25% of cooling consumption.`,
      ],
      note: `A unit that drips water, cools weakly or smells needs an inspection first. After it we tell you whether cleaning, a repair or a replacement makes sense.`,
    },
    {
      h: `How do I check for a water leak, and how often should the water tank be cleaned?`,
      list: [
        `Meter test: DEWA suggests reading the water meter, using no water for two hours and reading it again. If the reading has changed, you probably have a leak.`,
        `Toilet test: put food colouring in the cistern. If colour appears in the bowl without flushing, the cistern leaks.`,
        `Dripping taps: DEWA notes that a tap dripping once a second can waste up to 2,700 gallons of water a year.`,
        `Water heaters: DEWA advises insulating the heater and its pipes and switching it off when you are away.`,
        `Water tanks: Dubai Municipality advised residents in March 2025 to disinfect and clean water tanks and plumbing systems at least every six months, using companies approved by the Municipality, and to drain water that has stood unused.`,
      ],
      note: `Tank disinfection is therefore a job for an approved company. Ask to see the approval before the work, whoever you book.`,
    },
    {
      h: `What does Dubai Municipality require for a private swimming pool?`,
      p: `Dubai Municipality's Private Swimming Pools Safety Guidelines (DM-HSD-GU80-PRSPS2) apply to pools in villas, including spas and portable pools filled to 300 mm or more. Key points for owners and occupiers:`,
      list: [
        `Registration: a villa pool must be registered with Dubai Municipality before construction, and changes need its approval.`,
        `Barrier: walls and fences at least 1.20 m high, with self-closing, self-latching gates and the latch release at least 1.50 m above the ground.`,
        `Water quality: free chlorine of 1 to 2 mg/l and a pH of 7.4 to 7.6.`,
        `Testing: pH, chlorine and temperature are tested daily before use, other chemical values every 15 days and microbiology every two months, with all readings kept in a logbook.`,
        `Maintenance: a competent person maintains the filtration and disinfection systems, and damaged parts are repaired immediately.`,
        `Chemicals: stored in a dedicated, locked area.`,
      ],
    },
    {
      h: `What about cleaning, pest control and fire detectors?`,
      list: [
        `Cleaning: our apartment cleaning covers regular, deep and move-out cleaning. Good cleaning also shows problems early, such as damp patches, mould near AC vents or a slow drain.`,
        `Pest control: this is a regulated activity. Dubai Municipality's Public Health Pest Control Section gives pest control companies their no-objection certificate, evaluates them and publishes the list of companies it has licensed. Pest control is not one of our services, so use a company from that list.`,
        `Fire detectors: according to u.ae, owners of residential houses must install fire detecting devices and subscribe to the Civil Defence electronic system, under a UAE Cabinet resolution of September 2020.`,
      ],
    },
    {
      h: `How does a maintenance job work with us, step by step?`,
      list: [
        `Step 1: you describe the problem and send photos or a short video, with the location and type of property.`,
        `Step 2: we tell you whether it looks like a job for you, your landlord or the building management, so the right person approves it.`,
        `Step 3: a technician inspects where needed. Some faults can be priced from photos, and others need a visit.`,
        `Step 4: you receive a written quotation that separates labour from materials.`,
        `Step 5: you arrange access: the landlord's consent if you are a tenant, and the building's work permit or gate pass if it has one.`,
        `Step 6: the work is done at the agreed time, by us or by a partner company.`,
        `Step 7: you check the work, and you receive the invoice. Keep it, because it is your proof for the landlord or for your deposit.`,
      ],
      note: `We do not promise a completion time before the inspection, because hidden faults, parts and building access all affect it.`,
    },
    {
      h: `What should I send to get a quotation?`,
      list: [
        `Photos or a video of the fault, and of the unit's name plate for AC units and water heaters`,
        `The area and the building or community name`,
        `Whether you are the tenant, the owner or the manager`,
        `For tenants: who is responsible for the repair under the lease, if you know`,
        `The building's rules for contractors, if any: permit, working hours, lift booking`,
        `Convenient days and times for a visit`,
      ],
    },
    {
      h: `How much do technical and maintenance services cost in Dubai?`,
      p: `No authority sets prices for repairs, and we do not publish invented ones. A quotation has these parts:`,
      list: [
        `Labour: depends on the trade, the time and whether the job needs one visit or more.`,
        `Materials and spare parts: listed separately in the quotation.`,
        `Inspection: if a visit is needed only to diagnose the fault, we tell you beforehand whether it is charged.`,
        `Government fees: ordinary repairs have none. Where a job needs an approval, for example a DEWA application for an electrical alteration, the official fee is shown separately from our service fee.`,
        `Building charges: if your building asks contractors for a permit fee or a deposit, that amount is set by the building, not by us.`,
      ],
      note: `Who finally pays, landlord or tenant, is decided by your lease and Law No. 26 of 2007, not by the maintenance company. We can address the invoice to the party who is responsible.`,
    },
    {
      h: `Can outdoor maintenance be done in the summer afternoon?`,
      p: `Not between 12:30 pm and 3:00 pm from 15 June to 15 September. In those hours MOHRE's midday break stops work under the sun and in open places, which includes rooftop AC units, outdoor pools and external painting. MOHRE lists a few exemptions, such as repairs that contain a hazard or restore an interrupted water supply. In summer, outdoor jobs are booked outside these hours.`,
    },
    {
      h: `Common maintenance mistakes`,
      list: [
        `A tenant ordering a repair without the landlord's permission, then being unable to recover the cost.`,
        `Calling a technician for a fault that belongs to the building's common parts.`,
        `Paying for a repair that the developer still owes under the one-year or ten-year liability.`,
        `Adding sockets, circuits or load without DEWA approval or an enrolled contractor.`,
        `Fitting a larger breaker instead of finding out why the old one trips.`,
        `Leaving AC filters and drains uncleaned through the summer.`,
        `Ignoring a small leak until it damages the ceiling of the flat below.`,
        `Returning a rented property without repairing damage, and losing part of the security deposit.`,
      ],
    },
    {
      h: `A simple maintenance checklist`,
      list: [
        `Monthly in summer: clean the AC filters`,
        `Every three months: press the test button on the RCD or ELCB in the distribution board`,
        `Every six months: water tank and plumbing system cleaned and disinfected by an approved company`,
        `From time to time: DEWA's two-hour meter test for hidden water leaks`,
        `Pools: daily pH and chlorine test before use, readings in the logbook`,
        `Before the lease ends: inspection, repairs and cleaning, with invoices kept`,
        `Always: lease, landlord's consent and building rules checked before work starts`,
      ],
      note: `The quarterly RCD test follows DEWA's regulations, which require a quarterly test notice to be displayed near the origin of the installation.`,
    },
    {
      h: `How we help`,
      p: `Efficient Group of Companies is a private consultancy in Al Qusais, Dubai, working since 2010. Our main business is manpower recruitment and supply, and we also arrange electrical, plumbing, air conditioning, carpentry, pool repair and cleaning jobs, working with partner technical services companies. We look at the problem, tell you honestly who is responsible for it, quote in writing and book the work. For a job that needs an approved or enrolled contractor, ask to see the approval before the work starts, from us as from anyone else. We are not a government office, and decisions on any permit or approval belong to DEWA, Dubai Municipality or your building. To start, send the details through our <a href="/contact/">contact page</a>.`,
    },
    {
      h: `Technical and maintenance services in Dubai: frequently asked questions`,
      html: faq([
        [`Who is responsible for maintenance in a rented flat in Dubai?`, `The landlord, unless the lease says otherwise. Article 16 of Dubai Law No. 26 of 2007 makes the landlord responsible for maintenance and for repairing defects that affect the tenant's use. The law lets the two sides agree a different split, so read your tenancy contract first.`],
        [`Can a tenant do repairs without the landlord's permission?`, `No. Article 19 of Law No. 26 of 2007 says a tenant may not make changes or carry out restoration or maintenance works without the landlord's permission and the licences the authorities require. Get the consent in writing before the work, so the cost and the deposit are clear.`],
        [`Do I need a Dubai Municipality permit for small repairs or painting?`, `Usually not. When Dubai Municipality launched its Building Self-Maintenance Permit in August 2023, it said the service removes the need for permits for basic maintenance and painting. Structural repairs are different and go through the Dubai Building Permit System. Your building may also have its own rules.`],
        [`Can any electrician change the wiring in my home in Dubai?`, `No. DEWA's regulations require electrical contractors to be enrolled with DEWA, and a consumer may not extend or alter an installation without DEWA's prior approval. Replacing a faulty fitting is maintenance. Adding circuits or load is an alteration that needs an enrolled contractor.`],
        [`What temperature should I set my AC to in Dubai?`, `DEWA recommends 24°C or higher. According to DEWA, each degree you raise the setting can save up to 5% of the air conditioner's consumption. It also recommends cleaning the filters at least once a month in summer and keeping doors and windows closed.`],
        [`How often should a water tank be cleaned in Dubai?`, `At least every six months. Dubai Municipality advised residents in March 2025 to disinfect and clean water tanks and plumbing systems at least every six months, using companies approved by the Municipality. Ask the company to show its approval before it starts.`],
        [`How much does a maintenance visit cost?`, `There is no official price, and it depends on the trade, the fault and the materials. We review photos or inspect, then send a written quotation that separates labour from materials. Ordinary repairs carry no government fee. Any official fee is shown separately.`],
        [`Is the developer responsible for defects in a new apartment?`, `For a time, yes. Under Article 40 of Dubai Law No. 6 of 2019, the developer is liable for structural defects for ten years from the completion certificate, and for defective mechanical, electrical and sanitary installations for one year from handover of the unit.`],
      ]),
    },
    {
      h: `Official sources`,
      p: `The main official pages behind the facts on this page. Rules and fees change, so check them again before you apply.`,
      html: sources([
        [`https://dlp.dubai.gov.ae/Legislation%20Reference/2019/Law%20No.%20(6)%20of%202019%20Concerning%20Ownership%20of%20Jointly%20Owned%20Real%20Property%20in%20the%20Emirate%20of%20Dubai.html`, `Dubai Legislation Portal: Law No. (6) of 2019 on jointly owned property`],
        [`https://u.ae/en/information-and-services/moving-to-the-uae/leasing-a-property-in-the-uae`, `UAE Government portal: Leasing a property in the UAE`],
        [`https://mediaoffice.ae/en/news/2023/august/13-08/dubai-municipality-launches-new-service`, `Government of Dubai Media Office: building self-maintenance permit`],
        [`https://www.dewa.gov.ae/-/media/DEWA_Regulations_for_Electrical_Installations_2017_Edition.ashx`, `DEWA: Regulations for Electrical Installations, 2017 edition`],
        [`https://www.dewa.gov.ae/en/about-us/service-guide/general-information/enrollment-of-consultants-contractors`, `DEWA: Enrolment of consultants and contractors`],
        [`https://dewa.gov.ae/en/customer/sustainability/spread-the-message/24-degrees-campaign`, `DEWA: Set your AC to 24°C`],
        [`https://www.mohre.gov.ae/en/guidance-and-awareness-portal-new/the-midday-break`, `MOHRE: The midday break`],
      ]),
    },
  ],
};

export default page;
