import { ArrowRight, Download, Languages, ShieldCheck, WifiOff } from "lucide-react";
import { buttonClass } from "../ui/Button";

// The Clinic Pulse Android app is a static APK in /public/downloads, so these are plain links (not Next routes).
export const CLINIC_PULSE_APK = "/downloads/ClinicPulse.apk";

const FEATURES = [
  { icon: WifiOff, t: "Works offline", d: "Token queue, patients, prescriptions and stock without internet" },
  { icon: Languages, t: "English and Urdu", d: "One tap to switch; Urdu shown right to left in Urdu script" },
  { icon: ShieldCheck, t: "Licensed per clinic", d: "Your key sets the number of doctors and branches" },
];

export function ClinicPulseBand({ withPageLink = true }: { withPageLink?: boolean }) {
  return (
    <section id="clinic-pulse" aria-labelledby="clinic-pulse-title" className="container-pp scroll-mt-24 pt-10 pb-4">
      <div data-reveal className="relative overflow-hidden rounded-[2rem] border border-[#14B8A6]/40 bg-gradient-to-br from-[#06261f] via-surface to-[#0A2540] px-6 py-10 sm:px-10">
        <div aria-hidden="true" className="absolute -top-20 -right-16 size-72 rounded-full bg-[#14B8A6]/15 blur-[100px]" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/downloads/clinic-pulse-icon.png" alt="" width={48} height={48} className="size-12 rounded-xl" />
              <span className="rounded-md bg-[#14B8A6] px-2.5 py-1 text-xs font-bold tracking-wider text-[#042f2e]">ANDROID APP</span>
              <span className="rounded-md border border-[#14B8A6]/70 px-2.5 py-1 text-xs font-bold tracking-wider text-[#5eead4]">TEST VERSION</span>
            </div>
            <h2 id="clinic-pulse-title" className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">
              Clinic Pulse: the heartbeat of your clinic
            </h2>
            <p className="mt-3 max-w-xl text-text-2">
              Live token queue, patient records, prescriptions in English and Urdu, medicine stock with barcode, and a daily report, all on one Android phone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CLINIC_PULSE_APK} download="ClinicPulse.apk" className={buttonClass("secondary", "lg", "!border-[#14B8A6] !bg-[#14B8A6] !text-[#042f2e] hover:!bg-[#2dd4bf]")}>
                <Download aria-hidden="true" className="size-4" /> Download APK
              </a>
              {withPageLink && (
                <a href="/clinic-pulse" className={buttonClass("secondary", "lg")}>
                  How to install <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              )}
            </div>
          </div>
          <ul className="grid gap-3 text-sm">
            {FEATURES.map((f) => (
              <li key={f.t} className="glass flex items-start gap-3 rounded-2xl p-4">
                <f.icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#14B8A6]" />
                <span><b className="block font-semibold text-text">{f.t}</b><span className="text-text-2">{f.d}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
