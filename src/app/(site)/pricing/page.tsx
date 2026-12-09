import type { Metadata } from "next";
import { GENERAL_FAQS } from "@/lib/catalog";
import { PricingTables } from "@/components/pp/PricingTables";
import { CtaBand, FaqList, JsonLd, SectionHead, faqSchema } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Software Pricing in Pakistan (PKR) | Power Pulse" },
  description: "Power Pulse software prices in PKR. Offline one-time license or Online monthly plan for all 7 softwares. No hidden charges. Buy on WhatsApp 0319 4893966.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(GENERAL_FAQS)} />
      <section className="pt-28 pb-20 sm:pt-36">
        <div className="container-pp">
          <SectionHead as="h1" eyebrow="Pricing" title="Simple, Honest Pricing in PKR" sub="Choose Offline (one-time payment) or Online (monthly). Select a software to see its packages." />
          <div className="mt-12"><PricingTables showSelector /></div>
        </div>
      </section>

      <section className="bg-bg-2 py-20">
        <div className="container-pp">
          <SectionHead eyebrow="FAQ" title="Pricing Questions" />
          <div className="mt-10"><FaqList faqs={GENERAL_FAQS} /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
