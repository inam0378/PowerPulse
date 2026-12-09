import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOGS } from "@/lib/blogs";
import { softwareBySlug } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { ProductMark } from "@/components/pp/ProductMark";
import { CtaBand, JsonLd, SectionHead } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Blog - Business Software Guides for Pakistan | Power Pulse" },
  description: "Guides for Pakistani businesses: property, dairy, clinic, restaurant, construction, khata and salon software. Offline vs Online explained. Power Pulse blog.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Power Pulse Blog",
    url: `${SITE.url}/blog`,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    blogPost: BLOGS.map((b) => ({ "@type": "BlogPosting", headline: b.h1, url: `${SITE.url}/blog/${b.slug}`, datePublished: b.date })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <section className="pt-28 pb-12 sm:pt-36">
        <div className="container-pp">
          <SectionHead as="h1" eyebrow="Blog" title="Power Pulse Blog" sub="Pakistani businesses ke liye aasan guides: hisab, khata, token, visit aur software chunne ka sahi tareeqa." />
        </div>
      </section>
      <section className="container-pp pb-10">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BLOGS.map((b) => {
            const s = b.product ? softwareBySlug(b.product) : null;
            return (
              <li key={b.slug}>
                <article className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-orange/50">
                  <div className="flex items-center gap-3">
                    {s ? <ProductMark s={s} size="sm" /> : null}
                    <p className="text-sm font-semibold text-orange">{s ? s.name : "Power Pulse Guide"}</p>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    <Link href={`/blog/${b.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">{b.h1}</Link>
                  </h2>
                  <p className="mt-3 flex-1 text-text-2">{b.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-orange">
                    Parhein <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </article>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
