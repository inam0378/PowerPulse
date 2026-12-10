// Long-form copy for each software page: SEO title/description, a day-to-day guide and a fifth FAQ.
// Kept apart from catalog.ts so the short product data stays easy to scan.

import type { Faq } from "./catalog";

export interface ProductContent {
  seoTitle: string;        // 45-60 chars, keyword first
  seoDescription: string;  // 150-160 chars, keyword + benefit + CTA + WhatsApp
  guideTitle: string;
  guide: string[];
  whyTitle: string;
  why: string[];
  faq: Faq;
}

const whiteLabelFaq = (name: string): Faq => ({
  q: `Can ${name} carry my own business name and logo?`,
  a: `Yes. Every demo is set up with your business name. With the Premium White Label license, ${name} shows your name and logo on the software, bills and receipts, so your customers see your brand, not ours.`,
});

export const PRODUCT_CONTENT: Record<string, ProductContent> = {
  "power-estate": {
    seoTitle: "Affordable Property Dealer Software in Pakistan | Power Pulse",
    seoDescription: "Affordable property dealer software in Pakistan from only Rs. 999/month. Listings, clients, visits and payments. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Power Estate works in a property office",
    guide: [
      "A typical day in a property office starts with calls: a buyer looking for a 5 marla house in Johar Town, an owner who wants to rent out a shop in Gulberg, an investor asking about plot files in Bahria Town. With Power Estate every one of these becomes a record in seconds. You add the property once with its size, demand, location, owner number and photos, and it is ready to show and share.",
      "When a client calls, open their profile to see what they asked for last time, which properties you already showed them and what they thought. Book a site visit, assign it to an agent and the visit appears on the day's schedule, so nobody forgets who is meeting whom and where.",
      "When a deal moves forward, record the token money, advance and balance against the deal. Power Estate keeps the running balance and your commission, received and pending, so the month-end accounts take minutes instead of an evening with a calculator. Everything works offline in the office and, with the Online plan, from your phone at the site.",
    ],
    whyTitle: "Why property dealers in Pakistan choose Power Estate",
    why: [
      "Most property dealer software is built for foreign markets and does not understand marla, kanal, files, token money or the way Pakistani deals actually close. Power Estate is property software in Pakistan built around exactly that workflow, from DHA Lahore and Bahria Town to Gulberg, Johar Town and every city where dealers work.",
      "It is licensed, comes with WhatsApp support in Urdu and English, and you can start with a 7 days free demo set up with your own office name.",
    ],
    faq: whiteLabelFaq("Power Estate"),
  },
  pcmr: {
    seoTitle: "Affordable Construction Material Software in Pakistan | Power Pulse",
    seoDescription: "Affordable construction material software in Pakistan from Rs. 999/month. Material, trucks, rent, site khata. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How PCMR runs a material and rental business",
    guide: [
      "A construction material business moves fast: trucks of bajri and sand leave in the morning, cement and steel go to three different sites, and shuttering that went out last month is still standing somewhere. PCMR records each movement as it happens, with the material, quantity, rate, truck, driver and site.",
      "Each customer and each site gets its own khata. When a contractor runs several projects, you see a clear balance for every site instead of one confusing total. Payments received are recorded against the right site, so recovery conversations are short and based on facts.",
      "For rental equipment, PCMR shows what is out, at which site and since when, so rent is calculated correctly and nothing is forgotten. Daily and monthly reports show material sold, rent earned and payments still pending.",
    ],
    whyTitle: "Why material suppliers choose PCMR",
    why: [
      "PCMR is construction software in Pakistan made for the way local suppliers and rental businesses work, with the terms you already use: bajri, crush, cement bags, steel tons, shuttering and site khata.",
      "It runs offline at the yard and, on the Online plan, lets you check balances from anywhere. Every license includes setup with your business name and WhatsApp support.",
    ],
    faq: whiteLabelFaq("PCMR"),
  },
  "power-vyapar": {
    seoTitle: "Affordable Khata Book Software in Pakistan | Power Pulse",
    seoDescription: "Affordable khata book software in Pakistan from only Rs. 799/month. Udhar khata, reminders, stock, daily sales. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Power Vyapar replaces the paper khata",
    guide: [
      "In most shops the khata register is the most important book in the building, and the easiest to lose. Power Vyapar keeps the same idea, a page for every customer, but on your phone or computer. When a customer takes goods on udhar, you add it in a few taps, and when they pay, the balance updates at once.",
      "When a balance has been pending too long, send the customer a polite reminder with the exact amount on WhatsApp straight from their khata. No arguments about what was written or erased, because every entry has a date.",
      "Power Vyapar also keeps your stock, warns you when items run low and shows today's sale and cash in and out, so the counter matches at closing time.",
    ],
    whyTitle: "Why shopkeepers are moving to Power Vyapar",
    why: [
      "Power Vyapar is khata software in Pakistan built for kiryana stores, wholesalers, medical stores, hardware and garment shops. It is simple enough for anyone at the counter and supported in Urdu and English on WhatsApp.",
      "Start with a 7 days free demo with your shop name and keep your existing customers' balances from day one.",
    ],
    faq: whiteLabelFaq("Power Vyapar"),
  },
  "doodh-pulse": {
    seoTitle: "Affordable Dairy & Milk Software in Pakistan | Power Pulse",
    seoDescription: "Affordable dairy software in Pakistan from only Rs. 799/month. Daily milk entry, automatic monthly bills, payments. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Doodh Pulse handles daily milk and monthly bills",
    guide: [
      "Milk business runs on small daily numbers that add up to big monthly amounts. Doodh Pulse lets you enter the morning and evening milk for each customer in seconds, including extra litres, missed days and rate changes.",
      "At the end of the month, Doodh Pulse calculates every customer's bill automatically from the daily entries and their rate. Share the bill on WhatsApp, record payments as they come in and see at a glance who has paid and who still owes.",
      "For dairy farms, the farm section keeps record of animals, daily milk production and farm expenses, so you know what the farm produces and what it costs.",
    ],
    whyTitle: "Why milk sellers and dairy farms use Doodh Pulse",
    why: [
      "Doodh Pulse is dairy software in Pakistan made for milk sellers, milk shops, collection centres and dairy farms, in cities and villages alike. It works offline, so weak internet is never a problem.",
      "Try it free for 7 days with your own business name and WhatsApp support in Urdu and English.",
    ],
    faq: whiteLabelFaq("Doodh Pulse"),
  },
  "resto-pulse": {
    seoTitle: "Affordable Restaurant Management Software in Pakistan | Power Pulse",
    seoDescription: "Affordable restaurant management software in Pakistan from Rs. 1,199/month. Tables, orders, KOT, bills. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Resto Pulse runs a busy service",
    guide: [
      "During a rush, a restaurant lives or dies on speed and accuracy. Resto Pulse shows every table on one screen, free, occupied or waiting for the bill, so the floor team always knows where to go next.",
      "Orders are taken for dine-in, takeaway and delivery, and a kitchen order ticket (KOT) goes to the kitchen straight away. When the table is ready to pay, the bill prints in seconds with the right items and prices, with no handwritten mistakes.",
      "You manage the menu yourself: add dishes and deals, change prices any time. At closing, the daily sale report shows sales by item, table and payment type, and staff records show who served what.",
    ],
    whyTitle: "Why restaurants and cafes choose Resto Pulse",
    why: [
      "Resto Pulse is restaurant software in Pakistan made for dhabas, cafes, fast food, BBQ and karahi restaurants and cloud kitchens. It runs offline, so a dropped internet connection never stops billing.",
      "Get a 7 days free demo with your restaurant's name, and WhatsApp support in Urdu and English whenever you need it.",
    ],
    faq: whiteLabelFaq("Resto Pulse"),
  },
  "clinic-pulse": {
    seoTitle: "Affordable Clinic Management Software in Pakistan | Power Pulse",
    seoDescription: "Affordable clinic management software in Pakistan from Rs. 1,299/month. Tokens, patient records, prescriptions. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Clinic Pulse keeps the clinic calm",
    guide: [
      "Patients arrive, take a token and wait their turn, with no arguments about who came first. The doctor sees the queue on screen and calls the next patient in order.",
      "Every patient has a file with past visits, history and previous prescriptions, so the doctor can see what was given last time before writing today's prescription. Prescriptions print with the clinic's name in seconds.",
      "Appointments can be booked in advance, and the daily patient report shows how many patients were seen and the fees collected, day by day.",
    ],
    whyTitle: "Why doctors choose Clinic Pulse",
    why: [
      "Clinic Pulse is clinic software in Pakistan built for general physicians, specialists, dental and skin clinics and polyclinics. With the Offline version, patient data stays on the clinic's own device.",
      "Start with a 7 days free demo set up with your clinic's name, with WhatsApp support in Urdu and English.",
    ],
    faq: whiteLabelFaq("Clinic Pulse"),
  },
  "cut-pulse": {
    seoTitle: "Affordable Salon Management Software in Pakistan | Power Pulse",
    seoDescription: "Affordable salon management software in Pakistan from only Rs. 699/month. Tokens, appointments, staff commission. 7 days free demo. WhatsApp 0319 4893966.",
    guideTitle: "How Cut Pulse ends the waiting-room chaos",
    guide: [
      "Walk-in customers get a token, so everyone knows their turn and nobody leaves for another salon out of frustration. Customers who prefer a fixed time can book an appointment with a specific staff member, and Cut Pulse stops double booking.",
      "Every customer's services, visits and spending are remembered. When a regular returns, you already know what they had last time.",
      "At the end of the day, Cut Pulse shows earnings by service and by staff member, and calculates each staff member's commission automatically, which removes one of the most common arguments in any salon.",
    ],
    whyTitle: "Why salons and parlors choose Cut Pulse",
    why: [
      "Cut Pulse is salon software in Pakistan for barber shops, men's salons, beauty parlors, bridal studios and spas. It works offline and comes with WhatsApp support in Urdu and English.",
      "Try it with a 7 days free demo set up with your salon's name.",
    ],
    faq: whiteLabelFaq("Cut Pulse"),
  },
};
