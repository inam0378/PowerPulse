import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Download } from "lucide-react";
import { SOFTWARES, softwareBySlug, formatPKR } from "@/lib/catalog";
import { SITE, demoLink } from "@/lib/site";
import { blogsForProduct } from "@/lib/blogs";
import { ProductMark } from "@/components/pp/ProductMark";
import { PPIcon } from "@/components/pp/icons";
import { WaButton } from "@/components/pp/WhatsApp";
import { PricingTables } from "@/components/pp/PricingTables";
import { CtaBand, FaqList, JsonLd, OfflineOnlineTable, SectionHead, faqSchema } from "@/components/pp/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SOFTWARES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = softwareBySlug((await params).slug);
  if (!s) return {};
  return {
    title: { absolute: s.seoTitle },
    description: s.seoDescription,
    keywords: [s.keyword, `${s.name} software`, "business software in Pakistan", "Power Pulse"],
    alternates: { canonical: `/software/${s.slug}` },
    openGraph: { type: "website", title: s.seoTitle, description: s.seoDescription, url: `/software/${s.slug}`, images: ["/opengraph-image"] },
  };
}

export default async function SoftwarePage({ params }: Props) {
  const s = softwareBySlug((await params).slug);
  if (!s) notFound();

  const prices = Object.values(s.prices).flat();
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: s.name,
    description: s.seoDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, Windows, Web",
    url: `${SITE.url}/software/${s.slug}`,
    ...(s.logo ? { image: `${SITE.url}${s.logo}` } : {}),
    featureList: s.features.map((f) => f.title).join(", "),
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: 6,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema(s.faqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div aria-hidden="true" className="absolute -top-40 left-1/3 -z-10 h-[460px] w-[760px] rounded-full blur-[120px]" style={{ background: `${s.color}40` }} />
        <div className="container-pp">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-2">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/software" className="hover:text-white">Softwares</Link> <span aria-hidden="true">/</span>{" "}
            <span className="text-white">{s.name}</span>
          </nav>
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-center gap-4">
                <ProductMark s={s} size="lg" />
                <p className="text-sm font-semibold tracking-wider text-orange uppercase">{s.forWho}</p>
              </div>
              <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">{s.name}</h1>
              <p className="mt-3 font-display text-2xl font-semibold text-orange sm:text-3xl">{s.tagline}</p>
              <p className="mt-5 max-w-2xl text-lg text-text-2">{s.intro}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WaButton href={demoLink(s.name)} size="lg">Get Free Demo</WaButton>
                <a href="#pricing" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5">
                  View Pricing <ArrowRight className="size-5" aria-hidden="true" />
                </a>
              </div>
              {s.appPage && (
                <Link href={s.appPage} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text-2 hover:text-white">
                  <Download className="size-4" aria-hidden="true" />Already have a license? Download the {s.name} app
                </Link>
              )}
            </div>
            <div className="rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8">
              <p className="text-sm font-semibold text-text-2">Starting from</p>
              <p className="mt-1 font-display text-4xl font-bold text-white">{formatPKR(s.prices.starter[0])}</p>
              <p className="text-text-2">one time (Offline) · or {formatPKR(s.prices.starter[1])} / month (Online)</p>
              <ul className="mt-6 space-y-2.5">
                {["7 days free demo with your name", "Offline + Online versions", "100% licensed software", "WhatsApp support in Urdu + English"].map((t) => (
                  <li key={t} className="flex gap-2.5 text-white"><Check className="mt-0.5 size-5 shrink-0 text-[#34d399]" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20 text-navy sm:py-24">
        <div className="container-pp">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-wider text-orange uppercase">Key Features</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Everything your business needs in {s.name}</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f) => (
              <div key={f.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <span className="grid size-12 place-items-center rounded-2xl text-white" style={{ background: s.color }}><PPIcon name={f.icon} className="size-6" /></span>
                <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who is it for */}
      <section className="container-pp py-20 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHead center={false} eyebrow="Who Is It For?" title={`${s.name} is made for`} sub={`If you run one of these businesses, ${s.name} saves you time every single day.`} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.audience.map((a) => (
              <li key={a} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/60 p-4 font-medium text-white">
                <Check className="size-5 shrink-0 text-orange" aria-hidden="true" />{a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offline vs Online */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <SectionHead eyebrow="Offline vs Online" title={`Choose how you run ${s.name}`} sub="Same software, two ways to pay. Pick what suits your business." />
          <div className="mx-auto mt-10 max-w-4xl"><OfflineOnlineTable product={s.name} /></div>
          <p className="mt-6 text-center text-sm text-text-2"><Link href="/why-us" className="font-semibold text-orange hover:underline">Read more about Offline, Online and the license system</Link></p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container-pp scroll-mt-24 py-20 sm:py-24">
        <SectionHead eyebrow="Pricing" title={`${s.name} Pricing`} sub="Three packages. One-time Offline or monthly Online." />
        <div className="mt-10"><PricingTables slug={s.slug} /></div>
      </section>

      {/* FAQ */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <SectionHead eyebrow="FAQ" title={`${s.name} - Frequently Asked Questions`} />
          <div className="mt-10"><FaqList faqs={s.faqs} /></div>
        </div>
      </section>

      <CtaBand title="Get License on WhatsApp" sub={`Start using ${s.name} today. 7 days free demo with your business name.`} product={s.name} />

      {/* Guides about this software (internal links to the blog) */}
      {blogsForProduct(s.slug).length > 0 && (
        <section className="container-pp pb-12">
          <h2 className="font-display text-xl font-bold text-white">{s.name} guides</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {blogsForProduct(s.slug).map((b) => (
              <li key={b.slug}>
                <Link href={`/blog/${b.slug}`} className="block h-full rounded-2xl border border-white/10 bg-surface/60 p-5 hover:border-orange/50">
                  <span className="font-semibold text-white">{b.h1}</span>
                  <span className="mt-2 block text-sm text-text-2">{b.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Other softwares (internal links) */}
      <section className="container-pp pb-20">
        <h2 className="font-display text-xl font-bold text-white">Other Power Pulse softwares</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {SOFTWARES.filter((o) => o.slug !== s.slug).map((o) => (
            <li key={o.slug}><Link href={`/software/${o.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-text-2 hover:border-white/40 hover:text-white">{o.name} <span className="text-muted">· {o.forWho}</span></Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
