import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { buttonClass } from "../ui/Button";
import { PCMR, POWER_ESTATE } from "@/lib/pcmr";

// Home page: the two offline Android apps, each with its own page and a direct download.
const APPS = [
  { href: "/pcmr", dl: PCMR.apkUrl, logo: "/pcmr/logo.png", name: "PCMR", line: "Construction material sale & rent", d: "Stock, bills, rentals with partial returns, deposits and khata. Android app + iPhone web app.", color: "#E0570B", text: "#ffffff" },
  { href: "/power-estate", dl: POWER_ESTATE.apkUrl, logo: "/power-estate/logo.png", name: "Power Estate", line: "Property dealer app", d: "Listings, clients, deals, commission, agreements and receipts. Android app.", color: "#C9A24E", text: "#14223D" },
];

export function PcmrAppBand() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="container-pp scroll-mt-24 pt-6 pb-4">
      <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1a1410] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold tracking-wider text-text">ANDROID APPS</span>
              <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-bold tracking-wider text-text">OFFLINE</span>
              <span className="rounded-md border border-white/30 px-2.5 py-1 text-xs font-bold tracking-wider text-text">NEW</span>
            </div>
            <h2 id="apps-title" className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">Download our offline apps</h2>
            <p className="mt-2 max-w-xl text-text-2">Install straight from this website — no store, no sign-in. English and Urdu, no internet needed.</p>
          </div>
          <Link href="/apps" className={buttonClass("secondary", "md")}>All apps <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {APPS.map((a) => (
            <div key={a.name} className="glass flex flex-col rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <Image src={a.logo} alt="" width={56} height={56} className="size-14 rounded-full" />
                <div><h3 className="font-display text-xl font-semibold">{a.name}</h3><p className="text-sm text-text-2">{a.line}</p></div>
              </div>
              <p className="mt-3 flex-1 text-sm text-text-2">{a.d}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={a.dl} className={buttonClass("secondary", "md")} style={{ background: a.color, borderColor: a.color, color: a.text }}>
                  <Download className="size-4" aria-hidden="true" />Download
                </a>
                <Link href={a.href} className={buttonClass("ghost", "md")}>Details <ArrowRight className="size-4" /></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
