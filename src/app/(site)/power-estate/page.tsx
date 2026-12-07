import type { Metadata } from "next";
import Image from "next/image";
import { Building2, CheckCircle2, Download, FileSignature, HandCoins, KeyRound, Languages, Smartphone, Users, WifiOff } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { POWER_ESTATE } from "@/lib/pcmr";

export const metadata: Metadata = {
  title: "Power Estate — property dealer app",
  description: "Power Estate: properties for sale and rent, clients, deals, commission, agreements, receipts and reminders for Pakistani property dealers. Works offline, in English and Urdu. Android app.",
  alternates: { canonical: "/power-estate" },
};

const GOLD = "#C9A24E";
const NAVY = "#14223D";

const FEATURES = [
  { icon: Building2, t: "Every property in your pocket", d: "Houses, flats, plots, shops and offices — for sale or rent, with photos and owners." },
  { icon: Users, t: "Clients and demands", d: "Buyers, tenants, owners and their requirements; matching properties in one tap." },
  { icon: HandCoins, t: "Deals and commission", d: "Token, advance, balance and your commission — received and still to receive." },
  { icon: FileSignature, t: "Agreements and receipts", d: "Sale and rent agreements, receipts and statements as PDF, shared on WhatsApp." },
  { icon: WifiOff, t: "Works without internet", d: "Everything stays on your phone, with daily backup." },
  { icon: Languages, t: "English and اردو", d: "Switch any time; Urdu reads right-to-left." },
];

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold" style={{ background: GOLD, color: NAVY }}>{n}</span>
      <span className="pt-0.5 text-text-2">{children}</span>
    </li>
  );
}

export default function PowerEstatePage() {
  return (
    <>
      <section className="container-pp pt-32 pb-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#C9A24E]/40 bg-gradient-to-br from-[#14223D] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 rounded-full bg-[#C9A24E]/20 blur-[110px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-md px-2.5 py-1 text-xs font-bold tracking-wider" style={{ background: GOLD, color: NAVY }}>ANDROID</span>
                <span className="rounded-md border border-[#C9A24E]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#e3c47e]">OFFLINE</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">Power Estate</h1>
              <p className="mt-1 text-text-2">Trusted Property Partner</p>
              <p className="mt-5 max-w-xl text-lg text-text-2">
                The property dealer’s office in one app: listings, clients, deals, commission, agreements and receipts — on your phone, with no internet.
              </p>
              <p dir="rtl" lang="ur" className="mt-3 max-w-xl text-lg leading-loose text-text-2" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                پراپرٹی ڈیلر کا پورا دفتر — ایک ایپ میں، بغیر انٹرنیٹ کے۔
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={POWER_ESTATE.apkUrl} className={buttonClass("secondary", "lg", "!border-[#C9A24E] !bg-[#C9A24E] !text-[#14223D] hover:!bg-[#d8b468]")}>
                  <Download className="size-5" aria-hidden="true" />Download for Android{POWER_ESTATE.apkSizeMb ? ` · ${POWER_ESTATE.apkSizeMb} MB` : ""}
                </a>
              </div>
              <p className="mt-3 text-sm text-muted">Version {POWER_ESTATE.version} · Android 7 or newer · needs a licence key to start</p>
            </div>
            <div className="mx-auto w-full max-w-xs">
              <Image src="/power-estate/badge.png" alt="Power Estate — Trusted Property Partner" width={640} height={640} className="rounded-full shadow-2xl" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="container-pp py-10">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">What it does</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-5">
              <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" style={{ color: GOLD }} />
              <span><b className="block font-semibold text-text">{f.t}</b><span className="text-sm text-text-2">{f.d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-pp py-10">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><Smartphone className="size-5" style={{ color: GOLD }} aria-hidden="true" />How to install</h2>
            <ol className="mt-4 space-y-3">
              <Step n={1}>Open this page in <b className="text-text">Chrome</b> on your Android phone and tap <b className="text-text">Download for Android</b>.</Step>
              <Step n={2}>Open the downloaded <b className="text-text">PowerEstate.apk</b>. If asked, allow <b className="text-text">“Install unknown apps”</b> for Chrome, go back and tap <b className="text-text">Install</b>.</Step>
              <Step n={3}>Open Power Estate. It shows your <b className="text-text">device code</b> — send it to us (button in the app) and paste the licence key we send back.</Step>
            </ol>
            <p dir="rtl" lang="ur" className="mt-5 rounded-xl bg-white/5 p-4 leading-loose text-text-2" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
              کروم میں ”ڈاؤن لوڈ“ دبائیں، فائل کھولیں اور انسٹال کریں۔ ایپ کھلنے پر ڈیوائس کوڈ ہمیں واٹس ایپ کریں، ہم لائسنس کی بھیجیں گے۔
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold"><KeyRound className="size-5" style={{ color: GOLD }} aria-hidden="true" />Licence key</h2>
            <p className="mt-2 text-text-2">Power Estate starts only after it is activated. Every phone has its own device code, and a key works only on the phone it was made for.</p>
            <ul className="mt-4 space-y-2">
              {["Install and open Power Estate — it shows your device code.", "Send it to Power Pulse on WhatsApp (one tap in the app).", "Paste the key you receive → Activate. Done."].map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-text-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-pp pt-4 pb-24">
        <p className="rounded-xl border border-[#5b4a22] bg-[#1d1a10] px-4 py-3 text-sm text-[#efe3c0]">
          <b style={{ color: "#e3c47e" }}>Your data, your responsibility:</b> all data is saved only on your phone. The dealer alone is responsible for it and for taking backups.
        </p>
      </section>
    </>
  );
}
