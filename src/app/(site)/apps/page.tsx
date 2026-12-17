import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Laptop, Tablet } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { PCMR, POWER_ESTATE } from "@/lib/pcmr";
import { RESTOPULSE } from "@/lib/restopulse";

export const metadata: Metadata = {
  title: "Apps — download",
  description: "Download Power Pulse's offline business apps: RestoPulse for Windows PC and Android tablet (restaurant POS), PCMR (construction material sale & rent) and Power Estate (property dealers). No store and no sign-in needed.",
  alternates: { canonical: "/apps" },
};

const APPS = [
  { name: "PCMR", line: "Construction material sale & rent", logo: "/pcmr/logo.png", page: "/pcmr", dl: PCMR.apkUrl, size: PCMR.apkSizeMb, color: "#E0570B", text: "#fff", what: "Android app · iPhone web app" },
  { name: "Power Estate", line: "Property dealer app", logo: "/power-estate/logo.png", page: "/power-estate", dl: POWER_ESTATE.apkUrl, size: POWER_ESTATE.apkSizeMb, color: "#C9A24E", text: "#14223D", what: "Android app" },
];

export default function AppsPage() {
  return (
    <section className="container-pp pt-32 pb-24">
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">Download our apps</h1>
      <p className="mt-3 max-w-2xl text-lg text-text-2">Offline business apps for Pakistani shops and dealers. Download straight from here — no Play Store, no account, no sign-in. Each app is unlocked with a licence key for your phone.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {APPS.map((a) => (
          <div key={a.name} className="glass flex flex-col rounded-2xl p-6">
            <Image src={a.logo} alt="" width={72} height={72} className="size-18 rounded-full" />
            <h2 className="mt-4 font-display text-2xl font-semibold">{a.name}</h2>
            <p className="text-text-2">{a.line}</p>
            <p className="mt-1 text-sm text-muted">{a.what}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={a.dl} className={buttonClass("secondary", "md")} style={{ background: a.color, borderColor: a.color, color: a.text }}>
                <Download className="size-4" aria-hidden="true" />Download{a.size ? ` · ${a.size} MB` : ""}
              </a>
              <Link href={a.page} className={buttonClass("ghost", "md")}>How to install <ArrowRight className="size-4" /></Link>
            </div>
          </div>
        ))}
        <div className="glass flex flex-col rounded-2xl p-6">
          <span className="grid size-18 place-items-center rounded-full bg-[#ffc800] text-[#0c0b09]"><Laptop className="size-8" aria-hidden="true" /></span>
          <h2 className="mt-4 font-display text-2xl font-semibold">RestoPulse for PC</h2>
          <p className="text-text-2">Restaurant POS for Windows PC and laptop</p>
          <p className="mt-1 text-sm text-muted">Version {RESTOPULSE.version} · works offline · Windows 10 / 11</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href={RESTOPULSE.zipUrl} className={buttonClass("secondary", "md", "!border-[#ffc800] !bg-[#ffc800] !text-[#0c0b09]")}>
              <Download className="size-4" aria-hidden="true" />Download · {RESTOPULSE.zipSizeMb} MB
            </a>
            <Link href="/restopulse" className={buttonClass("ghost", "md")}>How to install <ArrowRight className="size-4" /></Link>
          </div>
        </div>
        <div className="glass flex flex-col rounded-2xl p-6">
          <span className="grid size-18 place-items-center rounded-full bg-[#ffc800] text-[#0c0b09]"><Tablet className="size-8" aria-hidden="true" /></span>
          <h2 className="mt-4 font-display text-2xl font-semibold">RestoPulse Tablet</h2>
          <p className="text-text-2">Restaurant POS for Android tablets</p>
          <p className="mt-1 text-sm text-muted">Installs from Chrome · works offline</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="/restopulse-tablet/index.html" className={buttonClass("secondary", "md", "!border-[#ffc800] !bg-[#ffc800] !text-[#0c0b09]")}>Install</a>
          </div>
        </div>
      </div>
      <p className="mt-10 max-w-2xl text-sm text-muted">Android: after downloading, open the .apk file; if the phone asks, allow “Install unknown apps” for Chrome. All app data stays on your own phone — please keep backups.</p>
    </section>
  );
}
