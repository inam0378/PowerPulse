import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Download } from "lucide-react";
import { SOFTWARES, softwareBySlug, formatPKR, perDay, savePct } from "@/lib/catalog";
import { PRODUCT_CONTENT } from "@/lib/product-content";
import { blogsForProduct } from "@/lib/blogs";
import { SITE, demoLink } from "@/lib/site";
import { ProductMark } from "@/components/pp/ProductMark";
import { PPIcon } from "@/components/pp/icons";
import { WaButton } from "@/components/pp/WhatsApp";
import { PricingTables } from "@/components/pp/PricingTables";
import { ShareButtons } from "@/components/pp/motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Backdrop, Breadcrumbs, CtaBand, FaqList, JsonLd, OfflineOnlineTable, SectionHead, TrustChips, faqSchema } from "@/components/pp/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SOFTWARES.map((s) => ({ slug: s.slug }));
}

const kwTitle = (seoTitle: string) => seoTitle.split(" | ")[0];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = softwareBySlug((await params).slug);
  if (!s) return {};
  const c = PRODUCT_CONTENT[s.slug];
  return {
    title: { absolute: c.seoTitle },
    description: c.seoDescription,
    keywords: [s.keyword, kwTitle(c.seoTitle).toLowerCase(), `${s.name} software`, "business software in Pakistan", "licensed software Pakistan", "Power Pulse"],
    alternates: { canonical: `/softwares/${s.slug}` },
    openGraph: { type: "website", title: c.seoTitle, description: c.seoDescription, url: `/softwares/${s.slug}`, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: c.seoTitle, description: c.seoDescription, images: ["/opengraph-image"] },
  };
}

export default async function SoftwarePage({ params }: Props) {
  const s = softwareBySlug((await params).slug);
  if (!s) notFound();
  const c = PRODUCT_CONTENT[s.slug];
  const faqs = [...s.faqs, c.faq];
  const kw = kwTitle(c.seoTitle);
  const idx = SOFTWARES.findIndex((o) => o.slug === s.slug);
  const others = [1, 2, 3].map((k) => SOFTWARES[(idx + k) % SOFTWARES.length]);
  const guides = blogsForProduct(s.slug);

  const offers = (["starter", "business", "premium"] as const).flatMap((k) => {
    const label = k === "premium" ? "Premium White Label" : k[0].toUpperCase() + k.slice(1);
    return [
      { "@type": "Offer", name: `${label} - Offline (one time)`, price: s.prices[k][0], priceCurrency: "PKR", availability: "https://schema.org/InStock", url: `${SITE.url}/softwares/${s.slug}#pricing` },
      { "@type": "Offer", name: `${label} - Online (monthly)`, price: s.prices[k][1], priceCurrency: "PKR", availability: "https://schema.org/InStock", url: `${SITE.url}/softwares/${s.slug}#pricing`,
        priceSpecification: { "@type": "UnitPriceSpecification", price: s.prices[k][1], priceCurrency: "PKR", billingDuration: "P1M", unitCode: "MON" } },
    ];
  });
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: s.name,
    alternateName: kw,
    description: c.seoDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, Windows, Web",
    url: `${SITE.url}/softwares/${s.slug}`,
    ...(s.logo ? { image: `${SITE.url}${s.logo}` } : {}),
    featureList: s.features.map((f) => f.title),
    inLanguage: ["en", "ur"],
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    offers,
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Softwares", href: "/softwares" }, { name: s.name, href: `/softwares/${s.slug}` }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <ProductMark s={s} />
                <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">{s.name} · {s.forWho}</p>
              </div>
              <h1 className="mt-6 font-display text-4xl leading-[1.1] font-bold text-white sm:text-5xl">{kw}: <span className="text-gradient">{s.name}</span></h1>
              <p className="mt-4 font-display text-2xl font-semibold text-white/90">{s.tagline}</p>
              <p className="mt-5 max-w-2xl text-lg text-text-2">{s.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WaButton href={demoLink(s.name)} size="lg">Get Free Demo</WaButton>
                <a href="#pricing" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white backdrop-blur transition-colors hover:border-white/50 hover:bg-white/5">
                  View Pricing <ArrowRight className="size-5" aria-hidden="true" />
                </a>
              </div>
              <TrustChips className="mt-6" />
              {s.appPage && (
                <Link href={s.appPage} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text-2 hover:text-white">
                  <Download className="size-4" aria-hidden="true" />Already have a license? Download the {s.name} app
                </Link>
              )}
            </div>

            {/* 3D product card */}
            <div className="relative mx-auto w-full max-w-md">
              <div aria-hidden="true" className="absolute inset-6 rounded-full blur-[80px]" style={{ background: `${s.color}55` }} />
              <div className="animate-float-slow">
                <TiltCard max={10} glow="#FF6B00" className="group rounded-[2rem]">
                  <div className="relative rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.03] p-7 shadow-[0_40px_100px_-30px_rgba(37,99,235,0.6)] backdrop-blur-xl">
                    <div className="flex items-center gap-4 [transform:translateZ(40px)]">
                      <ProductMark s={s} size="lg" />
                      <div>
                        <p className="font-display text-2xl font-bold text-white">{s.name}</p>
                        <p className="text-sm text-text-2">{s.forWho}</p>
                      </div>
                    </div>
                    <ul className="mt-6 space-y-2.5 [transform:translateZ(25px)]">
                      {s.features.slice(0, 5).map((f) => (
                        <li key={f.title} className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a1128]/50 px-3 py-2.5 text-sm text-white">
                          <PPIcon name={f.icon} className="size-4 shrink-0 text-orange-2" />{f.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
                      <div>
                        <p className="text-xs text-text-2">Launch offer from <s className="decoration-orange/70">{formatPKR(s.oldPrices.starter[1])}</s></p>
                        <p className="font-display text-2xl font-bold text-white">{formatPKR(s.prices.starter[1])}<span className="text-sm font-medium text-text-2"> / month</span></p>
                        <p className="text-xs text-text-2">Only Rs. {perDay(s.prices.starter[1])} per day · or {formatPKR(s.prices.starter[0])} one time</p>
                      </div>
                      <span className="rounded-full border border-orange/50 bg-orange/10 px-3 py-1 text-xs font-bold text-orange-2">Save {savePct(s.oldPrices.starter[1], s.prices.starter[1])}%</span>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="Key Features" title={`${s.name} features for your business`} sub={`Everything you need from ${s.keyword}, in one simple app.`} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {s.features.map((f) => (
            <div key={f.title} data-reveal>
              <TiltCard max={8} glow="#FF6B00" className="group rounded-3xl">
                <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 backdrop-blur transition-colors group-hover:border-orange/50">
                  <span className="grid size-12 place-items-center rounded-2xl text-white shadow-[0_12px_28px_-10px_var(--c)] transition-transform duration-700 group-hover:[transform:rotateY(360deg)]" style={{ background: `linear-gradient(145deg, ${s.color}, ${s.color}aa)`, "--c": s.color } as CSSProperties}>
                    <PPIcon name={f.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-text-2">{f.desc}</p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </section>

      {/* Guide + Who is it for */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{c.guideTitle}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-2">
              {c.guide.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </div>
          <div data-reveal>
            <h2 className="font-display text-2xl font-bold text-white">Who Is It For?</h2>
            <p className="mt-2 text-text-2">{s.name} is made for:</p>
            <ul className="mt-6 space-y-3">
              {s.audience.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 font-medium text-white">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-orange/15"><Check className="size-4 text-orange-2" aria-hidden="true" /></span>{a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Offline vs Online */}
      <section className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="Offline vs Online" title={`Choose how you run ${s.name}`} sub="Same software, two ways to pay. Pick what suits your business." />
        <div data-reveal className="mx-auto mt-10 max-w-4xl"><OfflineOnlineTable product={s.name} /></div>
        <p className="mt-6 text-center text-sm text-text-2"><Link href="/why-us" className="font-semibold text-orange-2 hover:underline">Offline vs Online software and the license system explained</Link></p>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative isolate scroll-mt-24 overflow-hidden bg-bg-2 py-20 sm:py-24">
        <Backdrop variant="soft" />
        <div className="container-pp">
          <SectionHead eyebrow="Pricing" title={`${s.name} Pricing in PKR`} sub="Three packages. One-time Offline or monthly Online." />
          <div className="mt-10"><PricingTables slug={s.slug} /></div>
          <p className="mt-6 text-center text-sm text-text-2">Compare all 7 softwares on the <Link href="/pricing" className="font-semibold text-orange-2 hover:underline">business software pricing page</Link>.</p>
        </div>
      </section>

      {/* Why */}
      <section className="container-pp py-20 sm:py-24">
        <div data-reveal className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{c.whyTitle}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-2">
            {c.why.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <SectionHead eyebrow="FAQ" title={`${s.name}: Frequently Asked Questions`} />
          <div className="mt-10"><FaqList faqs={faqs} /></div>
        </div>
      </section>

      <CtaBand title="Get License on WhatsApp" sub={`Start using ${s.name} today. 7 days free demo with your business name.`} product={s.name} />

      {/* Internal links: guides, 3 other softwares, pricing, contact */}
      <section className="container-pp space-y-12 pb-20">
        {guides.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-bold text-white">{s.name} guides</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {guides.map((b) => (
                <li key={b.slug}>
                  <Link href={`/blog/${b.slug}`} className="block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-orange/50">
                    <span className="font-semibold text-white">{b.h1}</span>
                    <span className="mt-2 block text-sm text-text-2">{b.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2 className="font-display text-xl font-bold text-white">More business software in Pakistan</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/softwares/${o.slug}`} className="flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:border-orange/50">
                  <ProductMark s={o} size="sm" />
                  <span><span className="block font-semibold text-white">{kwTitle(PRODUCT_CONTENT[o.slug].seoTitle)}</span><span className="block text-sm text-text-2">{o.name}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-text-2">
            See <Link href="/pricing" className="font-semibold text-orange-2 hover:underline">software prices in Pakistan</Link>, or <Link href="/contact" className="font-semibold text-orange-2 hover:underline">contact Power Pulse for a free demo</Link>.
          </p>
        </div>
        <ShareButtons url={`${SITE.url}/softwares/${s.slug}`} title={c.seoTitle} />
      </section>
    </>
  );
}
