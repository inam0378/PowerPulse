import type { Metadata } from "next";
import { Check, Cloud, KeyRound, TriangleAlert, WifiOff, Store, Building2, Crown } from "lucide-react";
import { licenseLink, wa, demoLink } from "@/lib/site";
import { WaButton } from "@/components/pp/WhatsApp";
import { CtaBand, OFFLINE_POINTS, ONLINE_POINTS, OfflineOnlineTable, SectionHead, Backdrop, Breadcrumbs } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Offline vs Online Software in Pakistan & Licenses | Power Pulse" },
  description: "Offline software in Pakistan with one-time payment, or Online with monthly fee and access anywhere. Single, Business and Premium licenses. WhatsApp 0319 4893966.",
  alternates: { canonical: "/why-us" },
};

const LICENSES = [
  { icon: Store, name: "Single License", scope: "1 Branch / 1 Shop", body: "For one shop, clinic, office or outlet. All core features of the software.", plan: "Starter" },
  { icon: Building2, name: "Business License", scope: "Up to 3 Branches", body: "Run up to 3 branches with staff accounts and branch-wise reports.", plan: "Business", highlighted: true },
  { icon: Crown, name: "Premium License", scope: "Full Business + White Label", body: "All branches, plus your name and your logo on the software, bills and receipts.", plan: "Premium" },
];

export default function WhyUsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Offline vs Online + License", href: "/why-us" }]} />
          <SectionHead as="h1" eyebrow="Why Us" title="Offline vs Online Software in Pakistan & License System" sub="Every Power Pulse software comes in two versions. Here is how they differ, and how our licenses work." />
          <div className="mt-8 flex justify-center"><WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton></div>
        </div>
      </section>

      <section className="container-pp pb-20">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-white text-navy"><WifiOff className="size-6" aria-hidden="true" /></span>
            <h2 className="mt-5 font-display text-2xl font-bold text-white">OFFLINE</h2>
            <p className="mt-1 text-text-2">Best when internet is weak or you want everything on your own device.</p>
            <ul className="mt-6 space-y-3">
              {OFFLINE_POINTS.map((p) => <li key={p} className="flex gap-2.5 text-white"><Check className="mt-0.5 size-5 shrink-0 text-[#34d399]" aria-hidden="true" />{p}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-orange/60 bg-white p-6 text-navy sm:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-orange text-navy"><Cloud className="size-6" aria-hidden="true" /></span>
            <h2 className="mt-5 font-display text-2xl font-bold">ONLINE</h2>
            <p className="mt-1 text-slate-600">Best when you want to check your business from anywhere, or run more than one branch.</p>
            <ul className="mt-6 space-y-3">
              {ONLINE_POINTS.map((p) => <li key={p} className="flex gap-2.5"><Check className="mt-0.5 size-5 shrink-0 text-orange" aria-hidden="true" />{p}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10"><OfflineOnlineTable /></div>
      </section>

      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <SectionHead eyebrow="License System" title="3 Licenses for Every Size of Business" sub="Every package includes a genuine license. Pick the one that fits how many branches you run." />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {LICENSES.map(({ icon: I, name, scope, body, plan, highlighted }) => (
              <article key={name} className={highlighted ? "rounded-3xl border border-orange bg-surface p-6 sm:p-8" : "rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8"}>
                <span className="grid size-12 place-items-center rounded-2xl bg-orange/15 text-orange"><I className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{name}</h3>
                <p className="font-semibold text-orange">{scope}</p>
                <p className="mt-3 text-text-2">{body}</p>
                <p className="mt-4 text-sm text-muted">Included in the {plan} package</p>
              </article>
            ))}
          </div>

          <div role="note" className="mx-auto mt-10 flex max-w-3xl gap-4 rounded-2xl border border-warning/40 bg-warning/10 p-5 sm:p-6">
            <TriangleAlert className="mt-0.5 size-6 shrink-0 text-warning" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-white">Important Note</h3>
              <p className="mt-1 text-text-2">Software is licensed. You cannot resell or share license. For activation, contact on WhatsApp.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <WaButton href={wa("Assalam-o-Alaikum Power Pulse, I need help with license activation.")} variant="whatsapp"><KeyRound className="size-4" aria-hidden="true" />License Activation</WaButton>
                <WaButton href={licenseLink()} variant="outline">Buy a License</WaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
