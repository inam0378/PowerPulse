import type { Metadata } from "next";
import Link from "next/link";
import { GENERAL_FAQS, PLAN_META, SOFTWARES, formatPKR } from "@/lib/catalog";
import { PRODUCT_CONTENT } from "@/lib/product-content";
import { SITE, demoLink } from "@/lib/site";
import { PricingTables } from "@/components/pp/PricingTables";
import { WaButton } from "@/components/pp/WhatsApp";
import { AffordableLine, ReferSection, SeatsCounter, TrustBadges } from "@/components/pp/offers";
import { Backdrop, Breadcrumbs, CtaBand, FaqList, JsonLd, SectionHead, faqSchema } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Affordable Software Prices in Pakistan (PKR) | Power Pulse" },
  description: "Affordable business software in Pakistan from only Rs. 699/month or Rs. 6,999 one time. Launch offer up to 40% off. 7 days free demo. WhatsApp 0319 4893966.",
  alternates: { canonical: "/pricing" },
};

const CHOOSE = [
  { plan: "starter" as const, who: "One shop, one clinic, one office or one outlet. You want the full software for a single location at the lowest price." },
  { plan: "business" as const, who: "You run up to three branches, or you have staff who need their own logins and you want branch-wise reports." },
  { plan: "premium" as const, who: "You want the whole business on one system, with your own name and logo on the software, bills and receipts (White Label)." },
];

export default function PricingPage() {
  const products = SOFTWARES.map((s) => {
    const all = Object.values(s.prices).flat();
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${s.name} - ${PRODUCT_CONTENT[s.slug].seoTitle.split(" | ")[0]}`,
      description: PRODUCT_CONTENT[s.slug].seoDescription,
      brand: { "@type": "Brand", name: SITE.name },
      url: `${SITE.url}/softwares/${s.slug}`,
      offers: { "@type": "AggregateOffer", priceCurrency: "PKR", lowPrice: Math.min(...all), highPrice: Math.max(...all), offerCount: 6, availability: "https://schema.org/InStock", url: `${SITE.url}/pricing` },
    };
  });

  return (
    <>
      {products.map((p) => <JsonLd key={p.name} data={p} />)}
      <JsonLd data={faqSchema(GENERAL_FAQS)} />

      <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Pricing", href: "/pricing" }]} />
          <SectionHead as="h1" eyebrow="Pricing" title="Affordable Software Prices in Pakistan" sub="Launch offer prices for all 7 softwares. Choose Offline (one-time payment) or Online (monthly), then select a software." />
          <SeatsCounter className="mt-10" />
          <div className="mt-12"><PricingTables showSelector /></div>
          <TrustBadges className="mt-10" />
        </div>
      </section>

      <ReferSection />

      <section className="bg-bg-2 py-16 sm:py-20">
        <div className="container-pp"><AffordableLine /></div>
      </section>

      {/* How to choose */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <SectionHead eyebrow="Which package?" title="How to choose the right package" sub="All three packages include the same core software and a genuine license. The difference is how many branches you run and whether you want your own brand on it." />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {CHOOSE.map(({ plan, who }) => (
              <div key={plan} data-reveal className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                <h3 className="font-display text-xl font-bold text-white">{plan === "premium" ? "Premium White Label" : PLAN_META[plan].name}</h3>
                <p className="text-sm font-semibold text-orange-2">{PLAN_META[plan].license} · {PLAN_META[plan].summary}</p>
                <p className="mt-3 text-text-2">{who}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mx-auto mt-12 max-w-3xl space-y-5 text-lg leading-relaxed text-text-2">
            <h3 className="font-display text-2xl font-bold text-white">Offline one-time or Online monthly?</h3>
            <p>
              The Offline license is a one-time payment. The software runs on your own device without internet and there is no monthly fee. It suits a single shop, a milk seller, a clinic or an office where the owner is usually on site and the internet is not always reliable.
            </p>
            <p>
              The Online plan is a small monthly fee. Your data is backed up on a secure server, updates are free every month, and you can open the software from your phone anywhere, including several branches at once. It suits owners who travel, manage staff remotely or run more than one location. Read the full <Link href="/why-us" className="font-semibold text-orange-2 hover:underline">offline vs online software comparison</Link>.
            </p>
            <p>
              Not sure yet? Every software comes with a <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-2 hover:underline">7 days free demo on WhatsApp</a>, set up with your business name, so you can decide after trying it with real work.
            </p>
          </div>
        </div>
      </section>

      {/* Price overview table: all softwares at a glance */}
      <section className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="At a glance" title="All 7 softwares: starting prices" />
        <div data-reveal className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[560px] text-left">
            <caption className="sr-only">Starting prices of Power Pulse softwares in PKR</caption>
            <thead><tr className="bg-white/[0.05]"><th scope="col" className="p-4 font-semibold text-text-2">Software</th><th scope="col" className="p-4 font-semibold text-white">Offline from</th><th scope="col" className="p-4 font-semibold text-orange-2">Online from</th></tr></thead>
            <tbody>
              {SOFTWARES.map((s) => (
                <tr key={s.slug} className="border-t border-white/10">
                  <th scope="row" className="p-4 font-medium"><Link href={`/softwares/${s.slug}`} className="text-white hover:text-orange-2">{s.name}</Link> <span className="block text-sm font-normal text-text-2">{s.forWho}</span></th>
                  <td className="p-4 text-text-2">{formatPKR(s.prices.starter[0])} one time</td>
                  <td className="p-4 text-text-2">{formatPKR(s.prices.starter[1])} / month</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 text-center"><WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton></div>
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
