import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Milk, Printer, Smartphone, Store, Truck, WifiOff } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { FaqList } from "@/components/sections/FaqList";

// DoodhPulse is a static offline PWA in /public/doodhpulse. This page is its SEO landing page inside the Software section.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const PATH = "/software/doodhpulse";
const TITLE = "DoodhPulse: Milk Shop Software for Pakistan (Doodh Hisab App, Offline)";
const DESC =
  "DoodhPulse is an offline milk shop app for Pakistan: daily doodh delivery, customer khata and udhaar, counter sale, dahi and makhan stock, monthly bills on WhatsApp. Works without internet, in English and Urdu.";

const FEATURES = [
  { icon: Truck, t: "Daily delivery (subah / shaam)", d: "Mark every customer's milk in one tap, change quantity for today only, skip a day." },
  { icon: BookOpen, t: "Customer khata & udhaar", d: "Running balance per customer, payments, monthly bill sent on WhatsApp." },
  { icon: Milk, t: "Counter sale in seconds", d: "Doodh, dahi, makhan, lassi: tap Rs 100 and the app works out the kg." },
  { icon: Store, t: "2–3 shops, one phone", d: "Each dukaan keeps its own separate khata and reports. Switch in one tap." },
  { icon: Printer, t: "Receipts & reports", d: "Share receipts, see daily sale, expenses, gawala purchase and profit." },
  { icon: WifiOff, t: "100% offline", d: "All data stays on the owner's phone. Internet is needed only to install." },
];

const PRICES = [
  { plan: "Monthly", main: "Rs 999", extra: "Rs 499 / extra shop" },
  { plan: "Yearly", main: "Rs 7,999", extra: "Rs 3,999 / extra shop" },
  { plan: "Lifetime", main: "Rs 19,999", extra: "Rs 9,999 / extra shop" },
];

const FAQ = [
  { q: "Kya DoodhPulse internet ke baghair chalta hai?", a: "Haan. Install ke baad doodh ki delivery, khata, sale aur reports sab internet band kar ke chalte hain. Sara data mobile mein save hota hai." },
  { q: "Does DoodhPulse work on any Android phone?", a: "Yes. It installs from Chrome on any modern Android phone and opens from the home screen like a normal app. It also works on iPhone through Safari." },
  { q: "Ek se zyada dukaan ka hisab rakh sakte hain?", a: "Haan. Har dukaan ka khata, customers aur reports alag rehte hain. License mein jitni dukaanein hon, utni add kar sakte hain." },
  { q: "How do I get a license key?", a: "Open the app, enter your shop name and send the device code to PowerPulse on WhatsApp 0310-0007049. You receive a key that unlocks the app on that phone." },
  { q: "Data ka backup kaise hota hai?", a: "Settings mein Backup dabayein, file WhatsApp ya Google Drive par save kar lein. Naye phone par Restore se sara data wapas aa jata hai. Backup ki zimmedari dukaandar ki hai." },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "milk shop software Pakistan", "milk shop app", "dairy shop software", "dairy shop POS Pakistan",
    "doodh hisab app", "doodh ka hisab", "doodh khata app", "dudh wala app", "doodh delivery app",
    "udhaar khata app", "milk delivery management", "gawala hisab", "dairy billing app offline", "DoodhPulse",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "website", url: PATH, siteName: "PowerPulse", locale: "en_PK",
    title: "DoodhPulse: milk shop app that works offline", description: DESC,
    images: [{ url: "/doodhpulse/icon-512.png", width: 512, height: 512, alt: "DoodhPulse milk shop app" }],
  },
  twitter: { card: "summary", title: "DoodhPulse: milk shop app that works offline", description: DESC, images: ["/doodhpulse/icon-512.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "DoodhPulse",
      alternateName: ["Doodh Hisab App", "Milk Shop Khata App"],
      url: `${siteUrl}${PATH}`,
      installUrl: `${siteUrl}/doodhpulse/index.html`,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Point of sale, dairy shop management",
      operatingSystem: "Android, iOS (web app, works offline)",
      inLanguage: ["en", "ur"],
      description: DESC,
      image: `${siteUrl}/doodhpulse/icon-512.png`,
      featureList: FEATURES.map((f) => f.t),
      publisher: { "@type": "Organization", name: "PowerPulse", url: siteUrl, telephone: "+92-310-0007049", address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" } },
      offers: PRICES.map((p) => ({ "@type": "Offer", name: `${p.plan} license`, price: p.main.replace(/[^\d]/g, ""), priceCurrency: "PKR", availability: "https://schema.org/InStock", url: `${siteUrl}${PATH}#pricing` })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Software", item: `${siteUrl}/software` },
        { "@type": "ListItem", position: 3, name: "DoodhPulse", item: `${siteUrl}${PATH}` },
      ],
    },
  ],
};

const ACCENT = "#5ec8ff";

export default function DoodhPulsePage() {
  return (
    <div className="pt-28 pb-16 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="container-pp">
        <nav aria-label="Breadcrumb" className="text-sm text-text-2">
          <Link href="/" className="hover:text-text">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/software" className="hover:text-text">Software</Link> <span aria-hidden="true">/</span>{" "}
          <span className="text-text">DoodhPulse</span>
        </nav>

        {/* Hero */}
        <section className="relative mt-6 overflow-hidden rounded-[2rem] border border-[#5ec8ff]/40 bg-gradient-to-br from-[#081a33] via-surface to-[#0d1324] px-6 py-12 sm:px-10">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 rounded-full bg-[#5ec8ff]/15 blur-[110px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md px-2.5 py-1 text-xs font-bold tracking-wider text-[#04121f]" style={{ background: ACCENT }}>MILK SHOP APP</span>
                <span className="rounded-md px-2.5 py-1 text-xs font-bold tracking-wider text-[#04121f]" style={{ background: ACCENT }}>OFFLINE</span>
                <span className="rounded-md border px-2.5 py-1 text-xs font-bold tracking-wider" style={{ borderColor: ACCENT, color: ACCENT }}>NEW</span>
              </div>
              <h1 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-5xl">
                DoodhPulse: milk shop software for Pakistan that works without internet
              </h1>
              <p className="mt-4 max-w-xl text-lg text-text-2">
                Doodh ka poora hisab ek mobile par: roz ki delivery, customer khata aur udhaar, counter sale, aur mahine ka bill WhatsApp par. For dairy and milk shop owners across Pakistan.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/doodhpulse/DoodhPulse.apk" download="DoodhPulse.apk" className={buttonClass("secondary", "lg", "!border-[#5ec8ff] !bg-[#5ec8ff] !text-[#04121f] hover:!bg-[#8bd8ff]")}>
                  Download Android APK <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href="/doodhpulse/index.html" className={buttonClass("secondary", "lg")}>Install from Chrome</a>
                <a href="/doodhpulse/app.html" className={buttonClass("secondary", "lg")}>Open the app</a>
                <a href="https://wa.me/923100007049?text=DoodhPulse%20license" className={buttonClass("ghost", "lg")} rel="noopener">WhatsApp for license</a>
              </div>
            </div>
            <ul className="grid gap-3 text-sm">
              {[
                { icon: Smartphone, t: "Any Android phone", d: "Installs from Chrome, opens from the home screen" },
                { icon: WifiOff, t: "No internet needed", d: "Data saved on the phone only" },
                { icon: Store, t: "Multi-shop", d: "Separate khata for every dukaan" },
              ].map((f) => (
                <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-4">
                  <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" style={{ color: ACCENT }} />
                  <span><b className="block font-semibold text-text">{f.t}</b><span className="text-text-2">{f.d}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section aria-labelledby="dp-features" className="mt-20">
          <h2 id="dp-features" className="font-display text-2xl font-semibold sm:text-3xl">Everything a doodh dukaan needs</h2>
          <p className="mt-2 max-w-2xl text-text-2">Built for how milk shops in Lahore, Karachi, Faisalabad and every city actually work: subah-shaam delivery, monthly khata, and walk-in sale.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.t} className="glass rounded-2xl p-6">
                <f.icon aria-hidden="true" className="size-6" style={{ color: ACCENT }} />
                <h3 className="mt-3 font-semibold text-text">{f.t}</h3>
                <p className="mt-1 text-sm text-text-2">{f.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="dp-pricing" className="mt-20 scroll-mt-24">
          <h2 id="dp-pricing" className="font-display text-2xl font-semibold sm:text-3xl">DoodhPulse price in Pakistan</h2>
          <p className="mt-2 text-text-2">Per shop, paid once per plan. 7-day free trial. One-time setup Rs 1,000.</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {PRICES.map((p) => (
              <li key={p.plan} className="glass rounded-2xl p-6">
                <h3 className="text-sm font-semibold tracking-wider text-text-2 uppercase">{p.plan}</h3>
                <p className="mt-2 font-display text-3xl font-semibold text-text">{p.main}</p>
                <p className="mt-1 text-sm text-text-2">{p.extra}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Responsibility */}
        <p className="mt-10 max-w-3xl rounded-xl border border-[#1d4a6b] bg-[#07213a] px-4 py-3 text-sm text-[#d6ecff]">
          <b style={{ color: ACCENT }}>Your data, your responsibility:</b> all data is saved only on the shop owner&apos;s phone. The owner is responsible for it and for taking regular backups.
        </p>

        {/* FAQ */}
        <section aria-labelledby="dp-faq" className="mt-20">
          <h2 id="dp-faq" className="mb-6 font-display text-2xl font-semibold sm:text-3xl">Sawal jawab (FAQ)</h2>
          <FaqList faqs={FAQ.map((f, i) => ({ id: String(i), question: f.q, answer: f.a }))} />
        </section>
      </div>
    </div>
  );
}
