import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SOFTWARES, formatPKR } from "@/lib/catalog";
import { demoLink } from "@/lib/site";
import { ProductMark } from "@/components/pp/ProductMark";
import { WaButton } from "@/components/pp/WhatsApp";
import { CtaBand, SectionHead } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "All 7 Business Softwares in Pakistan | Power Pulse" },
  description: "Property, construction, khata, dairy, restaurant, clinic and salon software in Pakistan. Offline + Online, 100% licensed. Free 7 days demo on WhatsApp.",
  alternates: { canonical: "/software" },
};

export default function SoftwaresPage() {
  return (
    <>
      <section className="pt-28 pb-12 sm:pt-36">
        <div className="container-pp">
          <SectionHead as="h1" eyebrow="Our Softwares" title="7 Business Softwares for Pakistan" sub="Pick the software made for your business. Every one works Offline and Online, is 100% licensed and comes with a 7 days free demo." />
          <div className="mt-8 flex justify-center"><WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton></div>
        </div>
      </section>

      <section className="container-pp space-y-5 pb-10">
        {SOFTWARES.map((s) => (
          <article key={s.slug} className="grid gap-6 rounded-3xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-orange/50 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <ProductMark s={s} size="lg" />
            <div>
              <h2 className="font-display text-2xl font-bold text-white">{s.name} <span className="text-base font-medium text-orange">· {s.forWho}</span></h2>
              <p className="mt-1 font-medium text-white/90">{s.tagline}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-2">
                {s.features.map((f) => <li key={f.title} className="flex items-center gap-1.5"><Check className="size-4 text-[#34d399]" aria-hidden="true" />{f.title}</li>)}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <p className="text-sm text-text-2">From <span className="font-semibold text-white">{formatPKR(s.prices.starter[0])}</span> one time</p>
              <Link href={`/software/${s.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy hover:bg-white/90">
                View Details <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
