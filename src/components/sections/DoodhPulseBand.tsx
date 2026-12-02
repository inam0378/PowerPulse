import Link from "next/link";
import { ArrowRight, Milk, Store, WifiOff } from "lucide-react";
import { buttonClass } from "../ui/Button";

// DoodhPulse is a static offline app in /public/doodhpulse; its SEO page is /software/doodhpulse.
const FEATURES = [
  { icon: Milk, t: "Delivery, khata & counter sale", d: "Subah-shaam doodh, udhaar, monthly bill on WhatsApp" },
  { icon: Store, t: "2–3 shops on one phone", d: "Separate khata and reports for every dukaan" },
  { icon: WifiOff, t: "Works fully offline", d: "Data stays on the owner's phone" },
];

export function DoodhPulseBand() {
  return (
    <section id="doodhpulse" aria-labelledby="doodhpulse-title" className="scroll-mt-24 pt-10">
      <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-[#5ec8ff]/40 bg-gradient-to-br from-[#081a33] via-surface to-[#0d1324] px-6 py-10 sm:px-10">
        <div aria-hidden="true" className="absolute -top-20 -right-16 size-72 rounded-full bg-[#5ec8ff]/15 blur-[100px]" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md bg-[#5ec8ff] px-2.5 py-1 text-xs font-bold tracking-wider text-[#04121f]">MILK SHOP APP</span>
              <span className="rounded-md bg-[#5ec8ff] px-2.5 py-1 text-xs font-bold tracking-wider text-[#04121f]">OFFLINE</span>
              <span className="rounded-md border border-[#5ec8ff]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#5ec8ff]">NEW</span>
            </div>
            <h2 id="doodhpulse-title" className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">
              DoodhPulse: doodh ka hisab, mobile par, internet ke baghair
            </h2>
            <p className="mt-3 max-w-xl text-text-2">
              Milk shop software for Pakistan. Daily delivery, customer khata, counter sale and reports, all saved on the shop owner&apos;s phone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/software/doodhpulse" className={buttonClass("secondary", "lg", "!border-[#5ec8ff] !bg-[#5ec8ff] !text-[#04121f] hover:!bg-[#8bd8ff]")}>
                See DoodhPulse <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="/doodhpulse/index.html" className={buttonClass("secondary", "lg")}>Install</a>
            </div>
          </div>
          <ul className="grid gap-3 text-sm">
            {FEATURES.map((f) => (
              <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-4">
                <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#5ec8ff]" />
                <span><b className="block font-semibold text-text">{f.t}</b><span className="text-text-2">{f.d}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
