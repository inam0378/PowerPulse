// The 7 Power Pulse softwares: names, copy, SEO, pricing and FAQs.
// Plain data (no React), so both server pages and client components can import it.

export type PlanKey = "starter" | "business" | "premium";
export type Mode = "offline" | "online";

export interface Feature { title: string; desc: string; icon: string }
export interface Faq { q: string; a: string }

export interface Software {
  slug: string;
  name: string;
  shortName: string;
  forWho: string;           // "For Property Dealers"
  tagline: string;
  benefit: string;          // one line for cards
  intro: string;            // paragraph under the hero
  keyword: string;          // main SEO phrase
  icon: string;
  color: string;
  logo?: string;            // real logo when one exists in /public
  appPage?: string;         // existing download / licence page for the app
  seoTitle: string;
  seoDescription: string;
  features: Feature[];
  audience: string[];
  prices: Record<PlanKey, [offline: number, monthly: number]>;     // current (launch offer) prices
  oldPrices: Record<PlanKey, [offline: number, monthly: number]>;  // previous prices, shown struck through
  faqs: Faq[];
}

export const PLAN_META: Record<PlanKey, { name: string; license: string; summary: string; highlighted?: boolean }> = {
  starter: { name: "Starter", license: "Single License", summary: "1 branch / 1 shop" },
  business: { name: "Business", license: "Business License", summary: "Up to 3 branches", highlighted: true },
  premium: { name: "Premium", license: "Premium License", summary: "Full business + White Label" },
};

export const PLAN_FEATURES: Record<PlanKey, string[]> = {
  starter: ["1 branch / 1 shop", "All core features", "Daily and monthly reports", "WhatsApp support in Urdu + English", "Free setup with your business name"],
  business: ["Up to 3 branches", "Everything in Starter", "Staff and user accounts", "Branch-wise reports", "Priority WhatsApp support"],
  premium: ["Full business, all branches", "Everything in Business", "White Label: your name + your logo", "Custom bill / receipt design", "Dedicated onboarding session"],
};

const commonFaq = (name: string): Faq[] => [
  {
    q: `Can I try ${name} before buying?`,
    a: `Yes. Message us on WhatsApp at 0319 4893966 and we set up a 7 days free demo of ${name} with your business name, so you can test it with your real work before you pay.`,
  },
  {
    q: "What is the difference between Offline and Online?",
    a: "Offline is a one-time payment: the software runs on your device without internet and your data stays with you. Online is a monthly fee: you can open it from anywhere, your data is backed up on a secure server and updates are free.",
  },
];

export const SOFTWARES: Software[] = [
  {
    slug: "power-estate", name: "Power Estate", shortName: "Power Estate", forWho: "For Property Dealers",
    tagline: "Show Property. Book Visit. Close Deal.",
    benefit: "Listings, clients, visits and payments for property dealers in one app.",
    intro: "Power Estate is property dealer software made for Pakistani estate agents. Keep every house, plot, flat and shop with photos, match buyers and tenants, book visits and record token money, so no deal slips through the cracks.",
    keyword: "property software in Pakistan", icon: "building", color: "#C9A24E", logo: "/images/power-estate-property-dealer-software-pakistan.webp", appPage: "/power-estate",
    seoTitle: "Property Dealer Software in Pakistan | Power Estate by Power Pulse",
    seoDescription: "Best property dealer software in Pakistan. Manage listings, visits, clients and payments in one app. Offline + Online. Get 7 days free demo on WhatsApp 0319 4893966.",
    features: [
      { title: "Property Listing", desc: "Houses, plots, flats, shops and offices for sale or rent, with photos, size, demand and owner details.", icon: "building" },
      { title: "Client Management", desc: "Buyers, tenants and owners with their requirements, budget and full history in one profile.", icon: "users" },
      { title: "Visit Booking", desc: "Schedule site visits, assign them to your team and never forget a follow-up.", icon: "calendar" },
      { title: "Token & Payment Record", desc: "Token, advance and balance payments recorded against every deal, with receipts.", icon: "receipt" },
      { title: "WhatsApp Sharing", desc: "Send property details and photos to clients on WhatsApp in one tap.", icon: "share" },
      { title: "Udhar / Balance Tracking", desc: "See who still owes what, and your commission received and pending.", icon: "wallet" },
    ],
    audience: ["Property dealers and estate agents", "Real estate offices with several agents", "Builders selling their own units", "Rental and property management offices"],
    oldPrices: { starter: [15000, 1500], business: [35000, 3000], premium: [75000, 6000] },
    prices: { starter: [9999, 999], business: [24999, 1999], premium: [49999, 3999] },
    faqs: [
      ...commonFaq("Power Estate"),
      { q: "Can my agents use it too?", a: "Yes. The Business and Premium packages let you add staff accounts, so each agent records their own visits and clients while you see everything." },
      { q: "Can I share properties with clients on WhatsApp?", a: "Yes. Every listing can be shared with its details and photos on WhatsApp directly from the app." },
    ],
  },
  {
    slug: "pcmr", name: "PCMR", shortName: "PCMR", forWho: "Power Construction Material & Rent",
    tagline: "Material, Rent & Khata - All in One.",
    benefit: "Bajri, cement, steel, trucks, rental equipment and site-wise khata.",
    intro: "PCMR (Power Construction Material & Rent) is construction software for material suppliers and equipment rental businesses in Pakistan. Record every truck of bajri, bag of cement and ton of steel, track rented equipment and recover payments site by site.",
    keyword: "construction software in Pakistan", icon: "hardhat", color: "#E0570B", logo: "/images/pcmr-construction-material-software-pakistan.webp", appPage: "/pcmr",
    seoTitle: "Construction Material Software in Pakistan | PCMR by Power Pulse",
    seoDescription: "Best construction material and rent software in Pakistan. Track material, trucks, rent and payments. Offline + Online licensed software.",
    features: [
      { title: "Bajri, Cement, Steel Record", desc: "Stock in and out for bajri, sand, cement, steel, bricks and more, with rates and quantities.", icon: "package" },
      { title: "Truck / Delivery Tracking", desc: "Every delivery with truck number, driver, site and quantity, so nothing goes missing.", icon: "truck" },
      { title: "Rent Equipment Tracking", desc: "Shuttering, scaffolding, mixers and machines: what is out, at which site, since when.", icon: "wrench" },
      { title: "Site-wise Khata", desc: "A separate khata for every site and customer, with a clear running balance.", icon: "book" },
      { title: "Payment Recovery", desc: "Pending payments and rent due at a glance, with reminders you can send on WhatsApp.", icon: "coins" },
    ],
    audience: ["Construction material suppliers", "Shuttering and scaffolding rental businesses", "Contractors managing several sites", "Brick, sand and bajri dealers"],
    oldPrices: { starter: [15000, 1500], business: [35000, 3000], premium: [75000, 6000] },
    prices: { starter: [9999, 999], business: [24999, 1999], premium: [49999, 3999] },
    faqs: [
      ...commonFaq("PCMR"),
      { q: "Can I track rented equipment by site?", a: "Yes. Every item you rent out is linked to a site and customer, with the date it went out, so you always know what is where and how much rent is due." },
      { q: "Does it keep a separate khata for each site?", a: "Yes. Each site has its own khata, so one customer with three sites gets three clear balances." },
    ],
  },
  {
    slug: "power-vyapar", name: "Power Vyapar", shortName: "Power Vyapar", forWho: "For Every Shopkeeper / Khata",
    tagline: "Udhar, Khata, Stock - All in One Place.",
    benefit: "Customer khata, udhar reminders, stock and daily sales for any shop.",
    intro: "Power Vyapar is khata software for shopkeepers in Pakistan. Replace the paper register with a digital khata: record udhar, remind customers, keep stock under control and see your daily sale and cash in one place.",
    keyword: "khata software in Pakistan", icon: "store", color: "#2F6BFF",
    seoTitle: "Khata Book Software in Pakistan | Power Vyapar by Power Pulse",
    seoDescription: "Best khata book software in Pakistan for shopkeepers. Manage udhar, stock and daily sales easily. Offline + Online.",
    features: [
      { title: "Customer Khata", desc: "Every customer's udhar and payments in a clean digital khata instead of a paper register.", icon: "book" },
      { title: "Udhar Reminder", desc: "Send polite payment reminders to customers on WhatsApp in one tap.", icon: "bell" },
      { title: "Stock Management", desc: "Know what is in stock, what is running low and what to order next.", icon: "package" },
      { title: "Daily Sale Report", desc: "Today's sale, profit and best-selling items at a glance.", icon: "chart" },
      { title: "Cash In / Out", desc: "Record every rupee in and out of the counter, so cash always matches.", icon: "wallet" },
    ],
    audience: ["Kiryana and general stores", "Wholesalers and distributors", "Medical and cosmetics shops", "Hardware, garments and mobile shops"],
    oldPrices: { starter: [12000, 1200], business: [28000, 2500], premium: [60000, 5000] },
    prices: { starter: [7999, 799], business: [19999, 1499], premium: [39999, 2999] },
    faqs: [
      ...commonFaq("Power Vyapar"),
      { q: "Is it easy for someone who is not good with computers?", a: "Yes. Power Vyapar is built for shopkeepers, with simple screens and support in Urdu and English on WhatsApp whenever you need help." },
      { q: "Can I send udhar reminders to customers?", a: "Yes. You can send a payment reminder with the customer's balance on WhatsApp directly from their khata." },
    ],
  },
  {
    slug: "doodh-pulse", name: "Doodh Pulse", shortName: "Doodh Pulse", forWho: "For Dairy & Milk Business",
    tagline: "Daily Milk, Payment & Customer - No More Confusion.",
    benefit: "Daily milk entry, automatic monthly bills and payment tracking.",
    intro: "Doodh Pulse is dairy software for milk shops, milk sellers and dairy farms in Pakistan. Enter daily milk per customer in seconds, get the monthly bill calculated automatically and see who has paid and who has not.",
    keyword: "dairy software in Pakistan", icon: "milk", color: "#2BB673",
    seoTitle: "Dairy & Milk Software in Pakistan | Doodh Pulse by Power Pulse",
    seoDescription: "Best dairy software in Pakistan. Manage daily milk, customers, bills and payments. Trusted by dairy farms.",
    features: [
      { title: "Daily Milk Entry", desc: "Morning and evening milk per customer entered in seconds, including extra or missed days.", icon: "milk" },
      { title: "Monthly Bill Auto", desc: "The month's bill is calculated automatically from daily entries and rate.", icon: "calculator" },
      { title: "Customer Wise Record", desc: "Every customer's quantity, rate, bills and payments in one place.", icon: "users" },
      { title: "Payment Tracking", desc: "See who has paid, who owes and how much, at any time.", icon: "wallet" },
      { title: "Farm Management", desc: "Keep record of your animals, milk production and farm expenses.", icon: "tractor" },
    ],
    audience: ["Milk shops and milk sellers", "Dairy farms", "Milk collection centres", "Home delivery milk businesses"],
    oldPrices: { starter: [12000, 1200], business: [28000, 2500], premium: [60000, 5000] },
    prices: { starter: [7999, 799], business: [19999, 1499], premium: [39999, 2999] },
    faqs: [
      ...commonFaq("Doodh Pulse"),
      { q: "Is the monthly bill calculated automatically?", a: "Yes. Doodh Pulse adds up every customer's daily milk at their rate and prepares the monthly bill, which you can share on WhatsApp." },
      { q: "Can I manage my farm animals too?", a: "Yes. The farm management section keeps record of your animals, daily production and farm expenses." },
    ],
  },
  {
    slug: "resto-pulse", name: "Resto Pulse", shortName: "Resto Pulse", forWho: "For Restaurants & Cafes",
    tagline: "Order, Table, Menu & Bill - In Seconds.",
    benefit: "Billing, table bills with KOT, khata and sales reports for restaurants and cafes.",
    intro: "Resto Pulse is restaurant management software for restaurants, cafes and fast food outlets in Pakistan. Bill at the counter in seconds, hold table bills and send KOT to the kitchen, keep customer and supplier khata, and close the day with a clear sale report. The offline version runs on your own Windows PC without internet.",
    keyword: "restaurant software in Pakistan", icon: "utensils", color: "#F5A524", appPage: "/restopulse",
    seoTitle: "Restaurant Management Software in Pakistan | Resto Pulse by Power Pulse",
    seoDescription: "Best restaurant management software in Pakistan. Billing, table bills with KOT, kitchen screen, khata and PDF sales reports. Offline on your PC or online.",
    features: [
      { title: "Fast Counter Billing", desc: "Menu cards with photos, sizes and add-ons. Cash, card, JazzCash / Easypaisa, bank or khata.", icon: "receipt" },
      { title: "Table Bills & KOT", desc: "Hold a table's bill, send KOT to the kitchen, add more items later and check out when the table leaves.", icon: "grid" },
      { title: "Kitchen Screen & Slips", desc: "New orders reach the kitchen by themselves. Kitchen slip in one or two copies.", icon: "chef" },
      { title: "Customer & Supplier Khata", desc: "Credit bills, payments and balances for customers and suppliers, with PDF statements.", icon: "clipboard" },
      { title: "Sale Reports in PDF", desc: "Daily, monthly or any dates: sales by order type, cash and khata, supplier payments and net balance.", icon: "chart" },
      { title: "Staff, Waiters & Tables", desc: "Owner, manager, cashier and kitchen logins, waiter-wise sales, and profit hidden from staff.", icon: "users" },
    ],
    audience: ["Restaurants and dhabas", "Cafes and tea shops", "Fast food and pizza outlets", "BBQ, karahi and cloud kitchens"],
    oldPrices: { starter: [18000, 1800], business: [38000, 3200], premium: [70000, 5500] },
    prices: { starter: [11999, 1199], business: [27999, 2199], premium: [54999, 4499] },
    faqs: [
      ...commonFaq("Resto Pulse"),
      { q: "Does it print KOT for the kitchen?", a: "Yes. For a table, press Send KOT and the kitchen gets a ticket with the items but no prices. When the table orders more, the next KOT has only the new items, and the customer bill is printed at checkout." },
      { q: "Does Resto Pulse work without internet?", a: "Yes. The offline version runs on your own Windows PC with no internet, and phones and tablets in the restaurant join over the shop WiFi. You can download it from powerpulse.pk/restopulse and activate it with a licence key." },
      { q: "Can I change menu prices myself?", a: "Yes. You can add dishes and deals and change prices yourself at any time, without calling anyone." },
    ],
  },
  {
    slug: "clinic-pulse", name: "Clinic Pulse", shortName: "Clinic Pulse", forWho: "For Doctors & Clinics",
    tagline: "Token, Patient & Prescription - Smooth Clinic.",
    benefit: "Tokens, patient records, appointments and prescriptions for clinics.",
    intro: "Clinic Pulse is clinic management software for doctors and clinics in Pakistan. Give tokens in order, keep every patient's history, book appointments and print a clean prescription, so the clinic runs smoothly from the first patient to the last.",
    keyword: "clinic software in Pakistan", icon: "stethoscope", color: "#14B8C4", logo: "/images/clinic-pulse-clinic-management-software-pakistan.webp", appPage: "/clinic-pulse",
    seoTitle: "Clinic Management Software in Pakistan | Clinic Pulse by Power Pulse",
    seoDescription: "Best clinic management software in Pakistan for doctors. Token, patient record and appointments in one app.",
    features: [
      { title: "Token System", desc: "Patients get tokens in order, so the waiting room stays calm and fair.", icon: "ticket" },
      { title: "Patient Record", desc: "Every patient's visits, history and previous prescriptions in one file.", icon: "file" },
      { title: "Appointment Booking", desc: "Book appointments in advance and see the day's schedule at a glance.", icon: "calendar" },
      { title: "Prescription Slip", desc: "Print a clean prescription with your clinic name, in seconds.", icon: "clipboard" },
      { title: "Daily Patient Report", desc: "Patients seen and fees collected, day by day.", icon: "chart" },
    ],
    audience: ["General physicians and specialists", "Private clinics and polyclinics", "Dental and skin clinics", "Homeopathic and hakeem dawakhanas"],
    oldPrices: { starter: [20000, 2000], business: [40000, 3500], premium: [75000, 6000] },
    prices: { starter: [12999, 1299], business: [29999, 2499], premium: [59999, 4999] },
    faqs: [
      ...commonFaq("Clinic Pulse"),
      { q: "Can I print prescriptions with my clinic name?", a: "Yes. Prescriptions print with your clinic name and details. With the Premium package the whole software carries your name and logo." },
      { q: "Is patient data kept private?", a: "Yes. With the Offline version patient data stays on your own device. With the Online version it is stored on a secure server and only your login can open it." },
    ],
  },
  {
    slug: "cut-pulse", name: "Cut Pulse", shortName: "Cut Pulse", forWho: "For Salons & Beauty Parlors",
    tagline: "Token, Appointment & Customer - No Waiting.",
    benefit: "Tokens, appointments, customer history and staff commission for salons.",
    intro: "Cut Pulse is salon management software for barber shops, salons and beauty parlors in Pakistan. Give tokens, book appointments, remember every customer's services and calculate staff commission automatically.",
    keyword: "salon software in Pakistan", icon: "scissors", color: "#E4508C",
    seoTitle: "Salon Management Software in Pakistan | Cut Pulse by Power Pulse",
    seoDescription: "Best salon management software in Pakistan. Manage tokens, appointments and customers easily.",
    features: [
      { title: "Token System", desc: "Walk-in customers get a token, so everyone knows their turn.", icon: "ticket" },
      { title: "Appointment Booking", desc: "Book appointments by time and by staff member, and avoid double booking.", icon: "calendar" },
      { title: "Customer History", desc: "Every customer's services, visits and spending remembered.", icon: "users" },
      { title: "Daily Earning Report", desc: "Today's earning by service and by staff member.", icon: "chart" },
      { title: "Staff Commission", desc: "Each staff member's commission calculated automatically.", icon: "percent" },
    ],
    audience: ["Barber shops and men's salons", "Beauty parlors", "Bridal studios", "Spas and grooming lounges"],
    oldPrices: { starter: [10000, 1000], business: [25000, 2200], premium: [55000, 4500] },
    prices: { starter: [6999, 699], business: [17999, 1399], premium: [34999, 2799] },
    faqs: [
      ...commonFaq("Cut Pulse"),
      { q: "Does it calculate staff commission?", a: "Yes. Set each staff member's commission once and Cut Pulse calculates it automatically from the services they complete." },
      { q: "Can customers book appointments in advance?", a: "Yes. You can book appointments by time and staff member, so walk-ins and bookings never clash." },
    ],
  },
];

export const softwareBySlug = (slug: string) => SOFTWARES.find((s) => s.slug === slug) ?? null;

export const formatPKR = (n: number) => `PKR ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export const GENERAL_FAQS: Faq[] = [
  { q: "What is included in every package?", a: "Every package includes the software license, setup with your business name and WhatsApp support in Urdu and English. There are no hidden charges." },
  { q: "How do I buy a license?", a: "Message us on WhatsApp at 0319 4893966 with the software and package you want. We confirm the price, take payment and activate your license." },
  { q: "Can I switch from Offline to Online later?", a: "Yes. Tell us on WhatsApp and we will move your data and switch your license to the Online plan." },
  { q: "Can I resell or share my license?", a: "No. Each license is for your own business only and cannot be resold or shared. For more branches, choose the Business or Premium license." },
];

/** Real discount (whole %) from the old price to the current one. */
export const savePct = (oldP: number, newP: number) => Math.round((1 - newP / oldP) * 100);
/** Monthly price spread over 30 days, rounded down: 799 -> 26. */
export const perDay = (monthly: number) => Math.floor(monthly / 30);
/** Lowest current prices across all softwares. */
export const LOWEST = {
  offline: Math.min(...SOFTWARES.map((s) => s.prices.starter[0])),
  monthly: Math.min(...SOFTWARES.map((s) => s.prices.starter[1])),
};
