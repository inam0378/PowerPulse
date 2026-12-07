import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, KeyRound, WifiOff } from "lucide-react";
import { buttonClass } from "../ui/Button";

const FEATURES = [
  { icon: Boxes, t: "Sale + rent in one app", d: "Stock, bills, rentals with partial returns, deposits, khata" },
  { icon: WifiOff, t: "Works fully offline", d: "Android app, and a web app for iPhone" },
  { icon: KeyRound, t: "Licence key per phone", d: "Starts only after you activate it" },
];

export function PcmrAppBand() {
  return (
    <section id="pcmr" aria-labelledby="pcmr-title" className="container-pp scroll-mt-24 pt-6 pb-4">
      <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-[#E0570B]/40 bg-gradient-to-br from-[#2a1306] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
        <div aria-hidden="true" className="absolute -top-20 -right-16 size-72 rounded-full bg-[#E0570B]/15 blur-[100px]" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md bg-[#E0570B] px-2.5 py-1 text-xs font-bold tracking-wider text-white">ANDROID + IPHONE</span>
              <span className="rounded-md border border-[#E0570B]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#ff8a4c]">NEW</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Image src="/pcmr/logo.png" alt="" width={56} height={56} className="size-14" />
              <h2 id="pcmr-title" className="font-display text-3xl font-semibold text-balance sm:text-4xl">PCMR: construction material sale &amp; rent</h2>
            </div>
            <p className="mt-3 max-w-xl text-text-2">
              For material shops that also rent out shuttering, jacks, bamboo and scaffolding. English and Urdu, no internet needed.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/pcmr" className={buttonClass("secondary", "lg", "!border-[#E0570B] !bg-[#E0570B] !text-white hover:!bg-[#f0661a]")}>
                Get PCMR <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <ul className="grid gap-3 text-sm">
            {FEATURES.map((f) => (
              <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-4">
                <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#ff8a4c]" />
                <span><b className="block font-semibold text-text">{f.t}</b><span className="text-text-2">{f.d}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
