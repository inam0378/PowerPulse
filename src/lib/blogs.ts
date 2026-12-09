// Power Pulse blog posts (Roman Urdu). Plain data: the /blog pages, sitemap and product pages read from here.
// To add a post: copy one object, give it a new slug, and fill in the fields.

import type { Faq } from "./catalog";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ol" | "ul"; items: string[] };

export interface BlogPost {
  slug: string;
  product?: string;      // software slug this post promotes (for links + CTA)
  seoTitle: string;
  description: string;
  keyword: string;
  h1: string;
  excerpt: string;
  date: string;          // ISO date published
  body: Block[];
  faqs: Faq[];
  cta: string;
}

const P = (text: string): Block => ({ type: "p", text });
const H = (text: string): Block => ({ type: "h2", text });
const OL = (...items: string[]): Block => ({ type: "ol", items });
const UL = (...items: string[]): Block => ({ type: "ul", items });
const DEMO_FAQ: Faq = { q: "Demo kaise milega?", a: "WhatsApp 0319 4893966 par message karein, 7 Days Free Demo milega." };

export const BLOGS: BlogPost[] = [
  {
    slug: "best-property-dealer-software-pakistan",
    product: "power-estate",
    seoTitle: "Best Property Dealer Software in Pakistan | Power Estate",
    description: "Best property dealer software in Pakistan. Manage listings, visits, clients & payments. Offline + Online. Get 7 Days Free Demo on WhatsApp 0319 4893966.",
    keyword: "property dealer software in Pakistan",
    h1: "Best Property Dealer Software in Pakistan in 2026",
    excerpt: "Copy, diary aur WhatsApp chats se property ka kaam? Client bhool jata hai, visit miss hoti hai. Power Estate iska hal hai.",
    date: "2026-12-09",
    body: [
      P("Pakistan me har roz hazaron property deals hoti hain. Lekin zyada tar dealers abhi bhi copy, diary aur WhatsApp chats par kaam kar rahe hain. Result? Client bhool jata hai, visit miss ho jati hai, payment ka hisab kharab ho jata hai."),
      H("Property Dealer Ko Asal Problem Kya Hai?"),
      OL(
        "Client ka data gum ho jata hai",
        "Kaunsi property kis ko dikhayi, yaad nahi rehta",
        "Visit ka time bhool jate hain",
        "Payment aur commission ka hisab copy me ulajh jata hai",
        "Professional image nahi banti, client trust nahi karta",
      ),
      H("Power Estate - Iska Hal"),
      P("Power Estate specially Pakistan ke property dealers ke liye banaya gaya hai. Isme aapko milta hai:"),
      UL(
        "Property Listing: Plot, House, Commercial, File — sab with photos, price, location, owner detail",
        "Visit Booking: Client ka visit schedule karo, reminder ke saath",
        "Client Management: Har client ka poora record — kisne kya dekha, kya pasand kiya",
        "Payment & Commission: Token, advance, full payment, commission — sab auto hisab",
        "Offline + Online: Internet ho ya na ho, software chalta hai",
      ),
      H("Power Estate Kyun Best Hai?"),
      P("Kyunki ye sirf software nahi, aapka digital office hai. Aap Lahore, Karachi, Islamabad, DHA, Bahria Town — kahin bhi ho, apna poora business ek screen par dekh sakte ho."),
      H("Pricing"),
      P("Starter Rs. 15,000 One-Time / Rs. 1,500 Monthly. Business Rs. 35,000 / Rs. 3,000. Premium Rs. 75,000 / Rs. 6,000. Sab me license shamil hai. Koi hidden charges nahi."),
    ],
    faqs: [
      { q: "Kya Power Estate offline chalta hai?", a: "Ji haan, bina internet ke bhi chalta hai." },
      { q: "Kya mobile par chalega?", a: "Ji haan, mobile + laptop dono par." },
      DEMO_FAQ,
    ],
    cta: "Get 7 Days Free Demo on WhatsApp 0319 4893966 — Power Estate dekhein.",
  },
  {
    slug: "doodh-dairy-hisab-pakistan",
    product: "doodh-pulse",
    seoTitle: "How to Manage Doodh Dairy Hisab in Pakistan | Doodh Pulse",
    description: "Doodh dairy hisab ab aasan. Daily milk, monthly bill, customer khata. Doodh Pulse se sab auto. 7 Days Free Demo - WhatsApp 0319 4893966.",
    keyword: "dairy software in Pakistan",
    h1: "How to Manage Doodh Dairy Hisab in Pakistan - Complete Guide",
    excerpt: "Kisne kitna doodh liya, kisne paise diye, kis ka udhar baaki hai? Copy me ye sab sambhalna mushkil hai.",
    date: "2026-12-09",
    body: [
      P("Pakistan me doodh ka kaam subah 5 baje shuru hota hai. Lekin hisab shaam tak kharab ho jata hai. Kisne kitna doodh liya, kisne paise diye, kis ka udhar baaki hai — copy me ye sab sambhalna mushkil hai."),
      H("Doodh Walo Ki 3 Bari Ghaltiyan"),
      OL("Roz ka doodh likhna bhool jana", "Mahine ke end par bill galat banana", "Udhar ka hisab yaad na rakhna"),
      H("Doodh Pulse Kya Karta Hai?"),
      UL(
        "Daily Entry: Subah-shaam doodh entry 10 second me",
        "Auto Bill: Mahine ka bill auto ban jata hai, WhatsApp par bhejo",
        "Customer Khata: Har ghar ka hisab alag",
        "Payment Record: Kisne kab kitne diye",
        "Morning Report: Aaj kitna doodh gaya, kitne paise aane hain",
      ),
      H("Doodh Pulse Se Kya Faida Hoga?"),
      P("Aapka time bachega, paise nahi doobenge, customer ko professional bill milega."),
    ],
    faqs: [
      { q: "Kya gao me chalega?", a: "Ji, offline chalta hai." },
      { q: "Kya rate change kar sakte hain?", a: "Ji, rate kabhi bhi badal sakte hain." },
    ],
    cta: "Doodh Pulse ka 7 Days Free Demo lein - WhatsApp 0319 4893966.",
  },
  {
    slug: "best-clinic-management-software-pakistan",
    product: "clinic-pulse",
    seoTitle: "Best Clinic Management Software in Pakistan | Clinic Pulse",
    description: "Best clinic management software in Pakistan for doctors. Token, patient record, prescription. 7 Days Free Demo - 0319 4893966.",
    keyword: "clinic management software in Pakistan",
    h1: "Best Clinic Management Software for Doctors in Pakistan",
    excerpt: "Token ka system nahi, purani parchi gum, pehli dawai yaad nahi? Clinic Pulse clinic ko smooth banata hai.",
    date: "2026-12-09",
    body: [
      P("Clinic me sabse bara masla rush hai. Patient aate hain, token ka system nahi hota, purani parchi gum ho jati hai, doctor ko pata nahi chalta patient ko pehle kya dawai di thi."),
      H("Clinic Pulse Me Kya Hai?"),
      UL(
        "Token System: Auto token, waiting list",
        "Patient Record: Naam, age, history, pehli dawai — sab save",
        "Prescription: 1 click me print ya WhatsApp par bhejo",
        "Follow-up: Patient ko follow-up ka reminder",
        "Daily Report: Aaj kitne patient aaye, kitni fees aayi",
      ),
      H("Doctor Ke Liye Kyun Zaroori Hai?"),
      P("Kyunki patient ko lagta hai clinic professional hai. Aur doctor ka time bachta hai."),
    ],
    faqs: [
      { q: "Kya chhoti clinic ke liye hai?", a: "Ji, single doctor se lekar bara hospital tak." },
      { q: "Data safe hai?", a: "Ji, 100% private aur licensed." },
    ],
    cta: "Clinic Pulse Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "restaurant-hisab-kaise-rakhen",
    product: "resto-pulse",
    seoTitle: "Restaurant Ka Hisab Kaise Rakhen | Resto Pulse Guide",
    description: "Restaurant ka hisab kaise rakhen? Order, table, bill, stock. Resto Pulse se sab aasan. Free Demo - 0319 4893966.",
    keyword: "restaurant management software in Pakistan",
    h1: "Restaurant Ka Hisab Kaise Rakhen - Complete Guide",
    excerpt: "Order galat, bill me ghalti, table bhool gaye — customer dobara nahi aata. Resto Pulse se sab aasan.",
    date: "2026-12-09",
    body: [
      P("Restaurant me order galat ho jaye, bill me ghalti ho jaye, ya table bhool jaye — to customer dobara nahi aata."),
      H("Resto Pulse Me Kya Hai?"),
      UL(
        "Order System: Dine-in, Takeaway, Delivery — teeno",
        "Table Management: Kaunsi table khali, kaunsi busy",
        "Menu & Bill: Menu update karo, bill auto bane",
        "Stock: Chicken, masale, oil — khatam hone se pehle alert",
        "Daily Sale Report: Aaj kitni sale hui",
      ),
      H("Lahore, Karachi Ke Restaurants Kyun Le Rahe Hain?"),
      P("Kyunki customer ko fast service milti hai aur malik ko poora hisab milta hai."),
    ],
    faqs: [{ q: "Kya chhote dhabe par chalega?", a: "Ji, chhota cafe se bara restaurant tak." }],
    cta: "Resto Pulse Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "construction-material-khata-pcmr",
    product: "pcmr",
    seoTitle: "Construction Material Ka Khata | PCMR Complete Guide",
    description: "Construction material ka khata, bajri, cement, truck rent. PCMR se sab ek jagah. Free Demo - 0319 4893966.",
    keyword: "construction material software in Pakistan",
    h1: "Construction Material Ka Khata - PCMR Complete Guide",
    excerpt: "Bajri, cement, crush, steel, truck, rent, site khata — sab alag copy me? PCMR me sab ek jagah.",
    date: "2026-12-09",
    body: [
      P("Construction ka kaam sabse mushkil hisab hai. Bajri, cement, crush, steel, truck, rent, site khata — sab alag alag copy me hota hai."),
      H("PCMR Me Kya Hai?"),
      UL(
        "Material Record: Har material ka rate, quantity, supplier",
        "Truck Tracking: Kis truck ne kitne chakkar lagaye, kitna rent bana",
        "Site Khata: Har site ka alag khata",
        "Udhar / Payment: Kis se kitne lene hain, kis ko kitne dene hain",
        "Daily Report: Aaj kitna material gaya",
      ),
      H("Thekedar Aur Material Walon Ke Liye Best Kyun?"),
      P("Kyunki ek hi software me material + rent + khata — teeno aa jate hain."),
    ],
    faqs: [{ q: "Kya 3 sites ka hisab alag hoga?", a: "Ji, har site ka alag khata banega." }],
    cta: "PCMR Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "khata-book-app-vs-copy",
    product: "power-vyapar",
    seoTitle: "Khata Book App vs Copy | Why Shopkeepers Are Shifting",
    description: "Khata book app vs copy. Copy gum, hisab galat. Power Vyapar se udhar khata safe. Free Demo - 0319 4893966.",
    keyword: "khata book software in Pakistan",
    h1: "Khata Book App vs Copy - Why Shopkeepers Are Shifting",
    excerpt: "Copy gum ho jaye to paise doob jate hain. Isi liye dukaandar copy se app par aa rahe hain.",
    date: "2026-12-09",
    body: [
      P("Copy gum ho jaye to paise doob jate hain. Copy par likha hua mita diya jaye to jhagra ho jata hai. Isi liye ab dukaandar copy se app par aa rahe hain."),
      H("Copy Ke 4 Nuqsan"),
      OL("Gum ho sakti hai", "Pani se kharab ho sakti hai", "Hisab galat ho sakta hai", "Customer kehta hai maine de diye, saboot nahi hota"),
      H("Power Vyapar Me Kya Hai?"),
      UL(
        "Udhar Khata: Har customer ka khata",
        "WhatsApp Bill: Bill turant customer ko bhejo",
        "Stock: Dukaan ka stock",
        "Daily Hisab: Aaj kitni sale, kitna udhar, kitni recovery",
      ),
    ],
    faqs: [{ q: "Kya purani copy ka data daal sakte hain?", a: "Ji, hum help karenge." }],
    cta: "Power Vyapar Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "salon-management-software-pakistan",
    product: "cut-pulse",
    seoTitle: "Salon Management Software in Pakistan | Cut Pulse",
    description: "Salon management software in Pakistan. Appointment, token, customer record. Cut Pulse se salon professional. Free Demo - 0319 4893966.",
    keyword: "salon management software in Pakistan",
    h1: "Salon Management Software - Why Every Salon Needs It",
    excerpt: "Customer wait karta hai, chala jata hai, dusra salon pakad leta hai. Wajah? Token aur appointment ka system nahi.",
    date: "2026-12-09",
    body: [
      P("Salon me customer aata hai, wait karta hai, chala jata hai. Dusra salon pakad leta hai. Wajah? Token aur appointment ka system nahi hai."),
      H("Cut Pulse Me Kya Hai?"),
      UL(
        "Token & Appointment: Customer ka number, time fix",
        "Customer Record: Kisne kya karwaya, kab aaya",
        "Service Menu: Cutting, facial, makeup — sab with price",
        "Daily Sale: Aaj kitni earning hui",
        "SMS / WhatsApp Reminder: Customer ko yaad dilao",
      ),
      H("Salon Professional Kaise Lagta Hai?"),
      P("Jab customer ko token milta hai aur time par kaam hota hai, wo wapas aata hai aur doston ko bhi lata hai."),
    ],
    faqs: [{ q: "Kya ladies salon ke liye hai?", a: "Ji, gents + ladies dono ke liye." }],
    cta: "Cut Pulse Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "offline-vs-online-software-pakistan",
    seoTitle: "Offline vs Online Software - Which is Best? | Power Pulse",
    description: "Offline vs Online software - kaunsa best hai? Difference, price, license. Full guide. Free Demo - 0319 4893966.",
    keyword: "offline software Pakistan",
    h1: "Offline vs Online Software - Which is Best for Pakistani Business?",
    excerpt: "Sabse zyada poocha jane wala sawal. Dono achhe hain — bas aapki zaroorat par depend karta hai.",
    date: "2026-12-09",
    body: [
      P("Ye sabse zyada poocha jane wala sawal hai. Jawab simple hai — dono achhe hain, bas aapki zaroorat par depend karta hai."),
      H("Offline Software - Kis Ke Liye?"),
      UL(
        "Ek baar payment, phir koi monthly fee nahi",
        "Bina internet ke chalta hai",
        "Data aapke computer me rehta hai",
        "Best hai: Chhoti dukaan, doodh wala, single branch ke liye",
      ),
      H("Online Software - Kis Ke Liye?"),
      UL("Monthly fee", "Kahin se bhi kholo — mobile se bhi", "Auto backup, free updates", "Best hai: Multiple branches, jo har waqt bahar rehte hain"),
      H("License Kya Hai?"),
      P("Power Pulse ka software licensed hai. Single License 1 Branch, Business License 3 Branches, Premium License White Label — Aapka Naam, Aapka Logo. License share ya resell nahi kar sakte."),
    ],
    faqs: [{ q: "Kya baad me offline se online ja sakte hain?", a: "Ji, kabhi bhi upgrade kar sakte hain." }],
    cta: "Aapke liye kaunsa best hai? WhatsApp par poochein - 0319 4893966.",
  },
  {
    slug: "best-business-software-pakistan",
    seoTitle: "Best Business Software in Pakistan for Small Business",
    description: "Best business software in Pakistan. 7 softwares for 7 businesses. Compare, price, demo. WhatsApp 0319 4893966.",
    keyword: "business software in Pakistan",
    h1: "Best Business Software in Pakistan for Small Business",
    excerpt: "Har business ka software alag hota hai. 7 businesses, 7 softwares — apne business ke hisab se choose karein.",
    date: "2026-12-09",
    body: [
      P("Chhota business ho ya bara, bina software ke aage nahi barh sakta. Lekin har business ka software alag hota hai."),
      H("7 Businesses, 7 Softwares"),
      OL(
        "Property - Power Estate",
        "Construction - PCMR",
        "Dukaan / Khata - Power Vyapar",
        "Doodh / Dairy - Doodh Pulse",
        "Restaurant - Resto Pulse",
        "Clinic - Clinic Pulse",
        "Salon - Cut Pulse",
      ),
      H("Kaise Choose Karein?"),
      P("Apne business ke hisab se choose karein. Agar samajh na aaye to WhatsApp par batayein, hum bata denge kaunsa best hai."),
      H("Price Kitni Hai?"),
      P("Rs. 10,000 se Rs. 75,000 One-Time, ya Rs. 1,000 se Rs. 6,000 Monthly. Har package me license shamil hai."),
    ],
    faqs: [{ q: "Kya sab softwares ek saath le sakte hain?", a: "Ji, bundle discount milega. WhatsApp par poochein." }],
    cta: "Free Demo - WhatsApp 0319 4893966.",
  },
  {
    slug: "how-to-grow-property-business",
    product: "power-estate",
    seoTitle: "How to Grow Your Property Business with Software",
    description: "Property business kaise barhayein? Software se professional image, visit booking, client trust. Power Estate Guide - 0319 4893966.",
    keyword: "property software in Lahore",
    h1: "How to Grow Your Property Business with Software",
    excerpt: "Jo professional lagta hai, client usi ko deal deta hai. Growth ke 3 raaz aur Power Estate ka role.",
    date: "2026-12-09",
    body: [
      P("Lahore, DHA, Bahria Town me roz naye dealers aa rahe hain. Jo professional lagta hai, client usi ko deal deta hai."),
      H("Growth Ke 3 Raaz"),
      OL(
        "Professional Image: Jab aap client ko software se listing dikhate ho, wo trust karta hai",
        "Follow-up: Visit ke baad call karna, software yaad dilata hai",
        "Fast Response: Client ne poocha, aapne 1 minute me jawab diya — deal pakki",
      ),
      H("Power Estate Se Growth Kaise Hogi?"),
      P("Aapka har client, har property, har visit — sab record me. Aap bhoolenge nahi, client bhoolega nahi."),
    ],
    faqs: [{ q: "Naye dealer ke liye hai?", a: "Ji, naya ho ya purana, dono ke liye." }],
    cta: "Power Estate se apna business barhayein - WhatsApp 0319 4893966.",
  },
];

export const blogBySlug = (slug: string) => BLOGS.find((b) => b.slug === slug) ?? null;
export const blogsForProduct = (productSlug: string) => BLOGS.filter((b) => b.product === productSlug);
