import type { Metadata } from "next";
import { ClinicPulseBand, CLINIC_PULSE_APK } from "@/components/sections/ClinicPulseBand";

export const metadata: Metadata = {
  title: "Clinic Pulse for Android",
  description: "Download the Clinic Pulse Android app: token queue, patients, prescriptions in English and Urdu, and medicine stock.",
  alternates: { canonical: "/clinic-pulse" },
};

const STEPS = [
  { t: "Download", d: "Tap Download APK on your Android phone (Android 8 or newer). The file is about 6 MB." },
  { t: "Allow the install", d: "Open the downloaded file. If Android asks, allow \"Install unknown apps\" for your browser or file manager." },
  { t: "Activate", d: "Open Clinic Pulse and enter the license key you received from Power Pulse Group." },
  { t: "Set up your clinic", d: "Enter your clinic name, doctor name, address and phone. Choose an empty clinic or sample data to explore." },
];

export default function ClinicPulsePage() {
  return (
    <>
      <div className="pt-24" />
      <ClinicPulseBand withPageLink={false} />

      <section className="container-pp py-16" aria-labelledby="install-title">
        <h2 id="install-title" className="font-display text-2xl font-semibold sm:text-3xl">Install in four steps</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal className="glass rounded-[1.25rem] p-6">
              <span className="font-display text-sm font-semibold text-[#14B8A6]">Step {i + 1}</span>
              <h3 className="mt-1 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-text-2">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#14B8A6]/40 bg-[#06261f] p-6 text-sm text-text-2">
            <b className="block text-base text-text">Updating</b>
            Download the newest APK from this page and install it over the old app. Your data stays on the phone. If you installed a test build from before 7 December 2026, uninstall it once first.
          </div>
          <div className="rounded-2xl border border-[#6b4b0c] bg-[#2a1d08] p-6 text-sm text-[#efe6c8]">
            <b className="block text-base text-[#ffc800]">Your data, your responsibility</b>
            All clinic data is saved only on the phone. Use Profile › Back up to Google Drive regularly. This is a test version: check it before using it with real patients.
          </div>
        </div>

        <p className="mt-8 text-sm text-text-2">
          Need a license key? <a href="/contact" className="font-semibold text-[#14B8A6] underline-offset-4 hover:underline">Contact Power Pulse Group</a>.
          Direct download link: <a href={CLINIC_PULSE_APK} className="break-all font-semibold text-[#14B8A6] underline-offset-4 hover:underline">{CLINIC_PULSE_APK}</a>
        </p>
      </section>
    </>
  );
}
