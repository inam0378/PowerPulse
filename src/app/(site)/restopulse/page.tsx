import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2, Clock, Download, KeyRound, Laptop, LayoutDashboard, Receipt, ReceiptText, RotateCcw, ShieldCheck,
  Smartphone, Store, Tablet, Truck, Users, Wallet, WifiOff,
} from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { RESTOPULSE } from "@/lib/restopulse";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "RestoPulse Offline for Windows PC — download restaurant POS",
  description:
    "Download RestoPulse Offline 1.7.4, restaurant POS and billing software for Windows PC in Pakistan: table bills with KOT, kitchen screen, customer and supplier khata, sales reports in PDF. Works without internet. Activated with a licence key.",
  alternates: { canonical: "/restopulse" },
  openGraph: {
    type: "website",
    url: "/restopulse",
    title: "RestoPulse Offline for Windows PC — restaurant POS that works without internet",
    description: "Table bills with KOT, kitchen screen, khata, supplier accounts and PDF sales reports on your counter PC. Phones and tablets join over the shop WiFi.",
    images: ["/opengraph-image"],
  },
};

const Y = "#ffc800";

const FEATURES = [
  { icon: Store, t: "Fast counter billing", d: "Menu cards with photos, sizes and add-ons, search and favorites. Cash, card, JazzCash / Easypaisa, bank or khata." },
  { icon: Receipt, t: "Table bills and KOT", d: "Send KOT to the kitchen without prices, add more items later, check out when the table leaves." },
  { icon: ReceiptText, t: "Kitchen screen and slips", d: "New orders and KOTs appear in the kitchen by themselves. Kitchen slip can print twice: kitchen copy and waiter copy." },
  { icon: Wallet, t: "Customer khata", d: "Bill on credit, see every customer's balance, record payments and share a PDF statement." },
  { icon: Truck, t: "Supplier khata", d: "Purchases, part payments and what you still owe each supplier, with PDF statements." },
  { icon: LayoutDashboard, t: "Dashboard and PDF reports", d: "Today, this month or any dates: sales by order type, cash and khata, supplier payments and net balance." },
  { icon: Clock, t: "Late-night business day", d: "Open till 4 AM? Choose when your day starts, so bills after midnight count for the same night." },
  { icon: Users, t: "Staff, waiters and tables", d: "Owner, manager, cashier and kitchen logins. Waiter-wise sales. Profit and cost stay hidden from staff." },
  { icon: WifiOff, t: "Works without internet", d: "Everything runs on your counter PC. Phones and tablets join over the shop WiFi." },
];

const STEPS = [
  <span key="s1">Download <b className="text-text">{RESTOPULSE.zipName}</b> and unzip it. Copy the folder to <b className="text-text">C:\RestoPulse</b>.</span>,
  <span key="s2">Double-click <b className="text-text">START-RestoPulse.bat</b>. If Windows Firewall asks, press <b className="text-text">Allow</b>. The browser opens RestoPulse by itself.</span>,
  <span key="s3">Log in as <b className="text-text">owner</b>. The first password is in <b className="text-text">FIRST-LOGIN.txt</b> inside the folder.</span>,
  <span key="s4">RestoPulse shows your <b className="text-text">machine code</b>. Send it to Power Pulse on WhatsApp and paste the licence key we send back.</span>,
];

const UPDATE = [
  "Settings › Offline › Download backup file.",
  "Double-click STOP-RestoPulse.bat.",
  "Copy everything from the new RestoPulse-Offline-1.7 folder into C:\\RestoPulse and choose Replace. Never delete the data folder.",
  "Double-click START-RestoPulse.bat. Settings › Offline shows version 1.7.4.",
];

const NEW_IN = [
  "Dine-In table bills with KOT: the next KOT has only the new items",
  "Customer khata and supplier khata with PDF statements",
  "Dashboard money overview and new report sections, with Share",
  "Menu cards with a photo editor, tags and favorites",
  "Business day setting for restaurants open after midnight",
  "Kitchen slip twice: kitchen copy and waiter copy",
  "Start fresh: removes test sales before real billing starts",
  "Tax is off until you switch it on in Settings",
];

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-[#0c0b09]" style={{ background: Y }}>{n}</span>
      <span className="pt-0.5 text-text-2">{children}</span>
    </li>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "RestoPulse Offline",
  alternateName: "Resto Pulse",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Restaurant POS",
  operatingSystem: "Windows 10, Windows 11",
  softwareVersion: RESTOPULSE.version,
  downloadUrl: `${SITE.url}${RESTOPULSE.zipUrl}`,
  fileSize: `${RESTOPULSE.zipSizeMb}MB`,
  url: `${SITE.url}/restopulse`,
  description: "Offline restaurant POS and billing software for Windows PC: table bills with KOT, kitchen screen, customer and supplier khata, PDF sales reports.",
  publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
  offers: { "@type": "Offer", priceCurrency: "PKR", url: `${SITE.url}/softwares/resto-pulse#pricing` },
};

export default function RestoPulsePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="container-pp pt-32 pb-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#ffc800]/40 bg-gradient-to-br from-[#1c1606] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 rounded-full bg-[#ffc800]/15 blur-[110px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md bg-[#ffc800] px-2.5 py-1 text-xs font-bold tracking-wider text-[#0c0b09]">WINDOWS PC</span>
                <span className="rounded-md bg-[#ffc800] px-2.5 py-1 text-xs font-bold tracking-wider text-[#0c0b09]">OFFLINE VERSION</span>
                <span className="rounded-md border border-[#ffc800]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#ffc800]">VERSION {RESTOPULSE.version}</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold text-balance sm:text-5xl">RestoPulse Offline for Windows PC</h1>
              <p className="mt-4 max-w-xl text-lg text-text-2">
                Restaurant POS for the counter PC: billing, table bills with KOT, kitchen screen, khata and sales reports. It runs on your own computer with no internet, and phones and tablets join over the shop WiFi.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={RESTOPULSE.zipUrl} className={buttonClass("secondary", "lg", "!border-[#ffc800] !bg-[#ffc800] !text-[#0c0b09] hover:!bg-[#ffd633]")}>
                  <Download className="size-5" aria-hidden="true" />Download for Windows · {RESTOPULSE.zipSizeMb} MB
                </a>
                <a href={RESTOPULSE.guideUrl} className={buttonClass("secondary", "lg")}>Setup guide (PDF)</a>
              </div>
              <p className="mt-3 text-sm text-muted">
                Version {RESTOPULSE.version} · released {RESTOPULSE.released} · Windows 10 or 11 · needs a licence key to start (see below)
              </p>
            </div>
            <ul className="grid gap-3 text-sm">
              {[
                { icon: Laptop, t: "Counter PC or laptop", d: "Everything is saved on this computer" },
                { icon: Smartphone, t: "Phones on the shop WiFi", d: "Waiters and the owner open it in the browser" },
                { icon: ShieldCheck, t: "Locked to your computer", d: "One licence key per machine" },
              ].map((f) => (
                <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-4">
                  <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#ffc800]" />
                  <span><b className="block font-semibold text-text">{f.t}</b><span className="text-text-2">{f.d}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-pp py-10" aria-labelledby="rp-features">
        <h2 id="rp-features" className="font-display text-2xl font-semibold sm:text-3xl">What RestoPulse does</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-5">
              <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" style={{ color: Y }} />
              <span><b className="block font-semibold text-text">{f.t}</b><span className="text-sm text-text-2">{f.d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Install + update */}
      <section className="container-pp py-10" aria-labelledby="rp-install">
        <h2 id="rp-install" className="font-display text-2xl font-semibold sm:text-3xl">How to install</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><Laptop className="size-5" style={{ color: Y }} aria-hidden="true" />New installation</h3>
            <p className="mt-2 text-sm text-text-2">Nothing else to install: Node.js is already inside the folder.</p>
            <ol className="mt-4 space-y-3">
              {STEPS.map((s, i) => <Step key={i} n={i + 1}>{s}</Step>)}
            </ol>
            <a href={RESTOPULSE.zipUrl} className={buttonClass("secondary", "md", "mt-5 !border-[#ffc800] !bg-[#ffc800] !text-[#0c0b09]")}>
              <Download className="size-4" aria-hidden="true" />Download {RESTOPULSE.zipName}
            </a>
          </div>

          <div id="update" className="glass scroll-mt-28 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><RotateCcw className="size-5" style={{ color: Y }} aria-hidden="true" />Updating from 1.5 or 1.6</h3>
            <p className="mt-2 text-sm text-text-2">Your menu, bills, staff and licence stay. Only the program files are replaced.</p>
            <ol className="mt-4 space-y-3">
              {UPDATE.map((s, i) => <Step key={i} n={i + 1}>{s}</Step>)}
            </ol>
            <p className="mt-4 rounded-xl border border-warning/30 bg-warning/10 p-3 text-sm text-text-2">
              <b className="text-warning">Tax after the update:</b> new bills have no tax. If your restaurant charges sales tax, tick Settings › Charge tax on bills once.
            </p>
          </div>
        </div>
      </section>

      {/* What's new */}
      <section className="container-pp py-10" aria-labelledby="rp-new">
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 id="rp-new" className="font-display text-2xl font-semibold">New in version 1.7</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {NEW_IN.map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-text-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Licence */}
      <section className="container-pp py-10" aria-labelledby="rp-licence">
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 id="rp-licence" className="flex items-center gap-2 font-display text-2xl font-semibold"><KeyRound className="size-6" style={{ color: Y }} aria-hidden="true" />Licence key</h2>
          <p className="mt-2 max-w-2xl text-text-2">
            The download is free, but RestoPulse starts billing only after it is activated. Every computer has its own machine code, and a key works only on the computer it was made for.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Install and open RestoPulse: it shows your machine code.", "Send the code to Power Pulse on WhatsApp.", "Paste the key you receive and press Activate. Done."].map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-text-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{s}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-text-2">
            Need a key or a free demo? <Link href="/softwares/resto-pulse#pricing" className="font-semibold text-[#ffc800] underline-offset-4 hover:underline">See Resto Pulse prices</Link> or <Link href="/contact" className="font-semibold text-[#ffc800] underline-offset-4 hover:underline">contact Power Pulse</Link>.
          </p>
        </div>
      </section>

      {/* Tablet */}
      <section className="container-pp py-10" aria-labelledby="rp-tablet">
        <div className="glass flex flex-col gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#ffc800] text-[#0c0b09]"><Tablet className="size-7" aria-hidden="true" /></span>
            <div>
              <h2 id="rp-tablet" className="font-display text-xl font-semibold">No PC? Use RestoPulse Tablet</h2>
              <p className="mt-1 text-sm text-text-2">The same restaurant POS on an Android tablet or phone, installed from Chrome. It has its own licence, locked to one device.</p>
            </div>
          </div>
          <a href={RESTOPULSE.tabletUrl} className={buttonClass("secondary", "md", "shrink-0 !border-[#ffc800] !bg-[#ffc800] !text-[#0c0b09]")}>Install RestoPulse Tablet</a>
        </div>
      </section>

      {/* Responsibility */}
      <section className="container-pp pt-4 pb-24">
        <p className="flex items-start gap-3 rounded-xl border border-[#6b4b0c] bg-[#2a1d08] px-4 py-3 text-sm text-[#efe6c8]">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#ffc800]" aria-hidden="true" />
          <span><b className="text-[#ffc800]">Your data, your responsibility:</b> all data is saved only on your own computer. The restaurant alone is responsible for it and for keeping backups (Settings › Offline › Download backup file). Never delete the data folder.</span>
        </p>
      </section>
    </>
  );
}
