import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SOFTWARES, formatPKR } from "@/lib/catalog";
import { PRODUCT_CONTENT } from "@/lib/product-content";
import { ProductMark } from "@/components/pp/ProductMark";
import { WaButton } from "@/components/pp/WhatsApp";
import { TiltCard } from "@/components/ui/TiltCard";
import { Backdrop, Breadcrumbs, CtaBand, JsonLd, SectionHead, TrustChips } from "@/components/pp/blocks";
import { SITE, demoLink } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Business Software in Pakistan: All 7 Softwares | Power Pulse" },
  description: "Business software in Pakistan for property, construction, khata, dairy, restaurant, clinic and salon. Offline + Online, 100% licensed. Free demo: 0319 4893966.",
  alternates: { canonical: "/softwares" },
};

export default function SoftwaresPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Power Pulse softwares",
    itemListElement: SOFTWARES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/softwares/${s.slug}`, name: s.name })),
  };
  return (
    <>
      <JsonLd data={list} />
      <section className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Softwares", href: "/softwares" }]} />
          <SectionHead as="h1" eyebrow="Our Softwares" title="Business Software in Pakistan: 7 Softwares, One Group" sub="Pick the software made for your business. Every one works Offline and Online, is 100% licensed and comes with a 7 days free demo." />
          <div className="mt-8 flex flex-col items-center gap-5">
            <WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton>
            <TrustChips className="justify-center" />
          </div>
        </div>
      </section>

      <section className="container-pp space-y-5 pb-10">
        {SOFTWARES.map((s) => (
          <div key={s.slug} data-reveal>
            <TiltCard max={4} glow="#FF6B00" className="group rounded-3xl">
              <article className="relative grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-xl transition-colors group-hover:border-orange/50 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
                <ProductMark s={s} size="lg" className="transition-transform duration-700 group-hover:[transform:rotateY(360deg)]" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">{s.name} <span className="text-base font-medium text-orange-2">· {PRODUCT_CONTENT[s.slug].seoTitle.split(" | ")[0]}</span></h2>
                  <p className="mt-1 font-medium text-white/90">{s.tagline}</p>
                  <p className="mt-2 max-w-3xl text-text-2">{s.intro}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-2">
                    {s.features.map((f) => <li key={f.title} className="flex items-center gap-1.5"><Check className="size-4 text-[#34d399]" aria-hidden="true" />{f.title}</li>)}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 lg:items-end">
                  <p className="text-sm text-text-2">From <span className="font-semibold text-white">{formatPKR(s.prices.starter[0])}</span> one time</p>
                  <Link href={`/softwares/${s.slug}`} className="relative z-10 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy hover:bg-white/90">
                    View Details <span className="sr-only">of {s.name}</span><ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </TiltCard>
          </div>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
