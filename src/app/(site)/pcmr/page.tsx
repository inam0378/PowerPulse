import type { Metadata } from "next";
import Image from "next/image";
import { Apple, Boxes, CheckCircle2, Download, HardHat, KeyRound, Languages, Receipt, Share, ShieldCheck, Smartphone, SquarePlus, Truck, WifiOff } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { PCMR } from "@/lib/pcmr";

export const metadata: Metadata = {
  title: "PCMR — construction material sale & rent app",
  description: "PCMR (Power Construction Material + Rent): stock, sales, purchases, rentals with partial returns and deposits, customer accounts and reports. Works offline, in English and Urdu. Android app and iPhone web app.",
  alternates: { canonical: "/pcmr" },
};

const ORANGE = "#E0570B";

const FEATURES = [
  { icon: Boxes, t: "Stock for sale and for rent", d: "Cement, steel, bricks — and plates, jacks, bamboo, scaffolding. Low-stock alerts." },
  { icon: Truck, t: "Rentals that add up by themselves", d: "Daily / weekly / monthly rent, partial returns, damaged or lost items, deposits." },
  { icon: Receipt, t: "Bills, receipts, khata", d: "Invoices and rental bills as PDF, customer and supplier accounts, WhatsApp reminders." },
  { icon: WifiOff, t: "Works without internet", d: "Everything is saved on the phone. Daily automatic backup." },
  { icon: Languages, t: "English and اردو", d: "Switch any time. Urdu reads right-to-left, bills print in Urdu too." },
  { icon: ShieldCheck, t: "Your data stays with you", d: "No account, no cloud. The app is locked to your phone with a licence key." },
];

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: ORANGE }}>{n}</span>
      <span className="pt-0.5 text-text-2">{children}</span>
    </li>
  );
}

export default function PcmrPage() {
  return (
    <>
      {/* Hero */}
      <section className="container-pp pt-32 pb-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#E0570B]/40 bg-gradient-to-br from-[#2a1306] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 rounded-full bg-[#E0570B]/20 blur-[110px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md px-2.5 py-1 text-xs font-bold tracking-wider text-white" style={{ background: ORANGE }}>ANDROID</span>
                <span className="rounded-md px-2.5 py-1 text-xs font-bold tracking-wider text-white" style={{ background: ORANGE }}>IPHONE</span>
                <span className="rounded-md border border-[#E0570B]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#ff8a4c]">OFFLINE</span>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <Image src="/pcmr/logo.png" alt="" width={72} height={72} className="size-16 sm:size-[72px]" priority />
                <div>
                  <h1 className="font-display text-4xl font-semibold sm:text-5xl">PCMR</h1>
                  <p className="text-text-2">Power Construction Material + Rent</p>
                </div>
              </div>
              <p className="mt-5 max-w-xl text-lg text-text-2">
                One app for your material shop: sell cement and steel, rent out plates, jacks and scaffolding, and keep every customer’s account — on your phone, with no internet.
              </p>
              <p dir="rtl" lang="ur" className="mt-3 max-w-xl text-lg leading-loose text-text-2" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                تعمیراتی سامان کی فروخت اور کرایہ — ایک ہی ایپ میں، بغیر انٹرنیٹ کے۔
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {PCMR.apkReady ? (
                  <a href={PCMR.apkUrl} className={buttonClass("secondary", "lg", "!border-[#E0570B] !bg-[#E0570B] !text-white hover:!bg-[#f0661a]")}>
                    <Download className="size-5" aria-hidden="true" />Download for Android{PCMR.apkSizeMb ? ` · ${PCMR.apkSizeMb} MB` : ""}
                  </a>
                ) : (
                  <span className={buttonClass("secondary", "lg", "pointer-events-none opacity-60")}>Android: coming very soon</span>
                )}
                <a href="#iphone" className={buttonClass("secondary", "lg")}><Apple className="size-5" aria-hidden="true" />iPhone</a>
              </div>
              <p className="mt-3 text-sm text-muted">Version {PCMR.version} · Android 7 or newer · needs a licence key to start (see below)</p>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <Image src="/pcmr/art.jpg" alt="PCMR — Power Construction, Building the Future" width={800} height={800} className="rounded-[1.5rem] shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-pp py-10">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">What it does</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-5">
              <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" style={{ color: ORANGE }} />
              <span><b className="block font-semibold text-text">{f.t}</b><span className="text-sm text-text-2">{f.d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Install */}
      <section className="container-pp py-10">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">How to install</h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div id="android" className="glass scroll-mt-28 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><Smartphone className="size-5" style={{ color: ORANGE }} aria-hidden="true" />Android phone</h3>
            <ol className="mt-4 space-y-3">
              <Step n={1}>Open this page in <b className="text-text">Chrome</b> and tap <b className="text-text">Download for Android</b>.</Step>
              <Step n={2}>Open the downloaded <b className="text-text">PCMR.apk</b>. If the phone asks, allow <b className="text-text">“Install unknown apps”</b> for Chrome, then go back and tap <b className="text-text">Install</b>.</Step>
              <Step n={3}>Open PCMR. It shows your <b className="text-text">device code</b> — send it to us (button in the app) and paste the licence key we send back.</Step>
            </ol>
            <p dir="rtl" lang="ur" className="mt-5 rounded-xl bg-white/5 p-4 leading-loose text-text-2" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
              کروم میں ”ڈاؤن لوڈ“ دبائیں، فائل کھولیں اور انسٹال کریں۔ ایپ کھلنے پر ڈیوائس کوڈ ہمیں واٹس ایپ کریں، ہم لائسنس کی بھیجیں گے۔
            </p>
            {PCMR.apkReady && (
              <a href={PCMR.apkUrl} className={buttonClass("secondary", "md", "mt-5 !border-[#E0570B] !bg-[#E0570B] !text-white")}>
                <Download className="size-4" aria-hidden="true" />Download PCMR.apk
              </a>
            )}
          </div>

          <div id="iphone" className="glass scroll-mt-28 rounded-2xl p-6">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><Apple className="size-5" style={{ color: ORANGE }} aria-hidden="true" />iPhone (web app)</h3>
            <p className="mt-2 text-sm text-text-2">Apple does not allow apps to be installed from a website, so on iPhone PCMR installs as a web app on your home screen. It also works offline.</p>
            <ol className="mt-4 space-y-3">
              <Step n={1}>Open the PCMR web app in <b className="text-text">Safari</b> (with internet, only the first time).</Step>
              <Step n={2}>Tap <Share className="inline size-4 align-[-2px]" aria-label="Share" /> <b className="text-text">Share</b>, then <SquarePlus className="inline size-4 align-[-2px]" aria-hidden="true" /> <b className="text-text">Add to Home Screen</b>.</Step>
              <Step n={3}>Always open PCMR from the <b className="text-text">home-screen icon</b>, not from Safari — your data lives inside the installed app.</Step>
            </ol>
            <p className="mt-4 rounded-xl border border-warning/30 bg-warning/10 p-3 text-sm text-text-2">
              <b className="text-warning">Keep backups:</b> deleting the icon, or Settings → Safari → “Clear History and Website Data”, removes the web app’s data. Use More → Backup in the app regularly.
            </p>
            {PCMR.webReady ? (
              <a href={PCMR.webAppUrl} className={buttonClass("secondary", "md", "mt-5 !border-[#E0570B] !bg-[#E0570B] !text-white")}>Open the PCMR web app</a>
            ) : (
              <p className="mt-5 text-sm font-semibold" style={{ color: ORANGE }}>iPhone web app: coming very soon.</p>
            )}
          </div>
        </div>
      </section>

      {/* Licence */}
      <section className="container-pp py-10">
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold"><KeyRound className="size-6" style={{ color: ORANGE }} aria-hidden="true" />Licence key</h2>
          <p className="mt-2 max-w-2xl text-text-2">PCMR starts only after it is activated. Every phone has its own device code, and a key works only on the phone it was made for.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Install and open PCMR — it shows your device code.", "Send the code to Power Pulse on WhatsApp (one tap in the app).", "Paste the key you receive → Activate. Done."].map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-text-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Responsibility */}
      <section className="container-pp pt-4 pb-24">
        <p className="flex items-start gap-3 rounded-xl border border-[#6b3a0c] bg-[#2a1608] px-4 py-3 text-sm text-[#f3dcc8]">
          <HardHat className="mt-0.5 size-4 shrink-0" style={{ color: ORANGE }} aria-hidden="true" />
          <span><b style={{ color: "#ff8a4c" }}>Your data, your responsibility:</b> all data is saved only on your phone. The shopkeeper alone is responsible for it and for taking backups.</span>
        </p>
      </section>
    </>
  );
}
