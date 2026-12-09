import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BLOGS, blogBySlug, type Block } from "@/lib/blogs";
import { softwareBySlug } from "@/lib/catalog";
import { SITE, demoLink } from "@/lib/site";
import { ProductMark } from "@/components/pp/ProductMark";
import { WaButton } from "@/components/pp/WhatsApp";
import { FaqList, JsonLd, faqSchema } from "@/components/pp/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = blogBySlug((await params).slug);
  if (!b) return {};
  return {
    title: { absolute: b.seoTitle },
    description: b.description,
    keywords: [b.keyword, "business software in Pakistan", "Power Pulse"],
    alternates: { canonical: `/blog/${b.slug}` },
    openGraph: { type: "article", title: b.seoTitle, description: b.description, url: `/blog/${b.slug}`, publishedTime: b.date, images: ["/opengraph-image"] },
  };
}

/** "Label: text" list items get a bold label. */
function Item({ text }: { text: string }) {
  const i = text.indexOf(": ");
  if (i > 0 && i < 40) return <><strong className="text-white">{text.slice(0, i)}:</strong> {text.slice(i + 2)}</>;
  return <>{text}</>;
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((bl, i) => {
        if (bl.type === "h2") return <h2 key={i} className="mt-10 font-display text-2xl font-bold text-white">{bl.text}</h2>;
        if (bl.type === "p") return <p key={i} className="mt-4 text-lg leading-relaxed text-text-2">{bl.text}</p>;
        const List = bl.type === "ol" ? "ol" : "ul";
        return (
          <List key={i} className={`mt-4 space-y-2.5 pl-6 text-lg text-text-2 ${bl.type === "ol" ? "list-decimal" : "list-disc"} marker:text-orange`}>
            {bl.items.map((t) => <li key={t} className="pl-1"><Item text={t} /></li>)}
          </List>
        );
      })}
    </>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const b = blogBySlug((await params).slug);
  if (!b) notFound();
  const s = b.product ? softwareBySlug(b.product) : null;
  const related = BLOGS.filter((o) => o.slug !== b.slug).slice(0, 3);

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.h1,
    description: b.description,
    datePublished: b.date,
    dateModified: b.date,
    inLanguage: "ur-Latn",
    keywords: b.keyword,
    mainEntityOfPage: `${SITE.url}/blog/${b.slug}`,
    image: `${SITE.url}/opengraph-image`,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` } },
  };

  return (
    <>
      <JsonLd data={article} />
      {b.faqs.length > 0 && <JsonLd data={faqSchema(b.faqs)} />}

      <article lang="ur-Latn" className="pt-28 pb-16 sm:pt-36">
        <div className="container-pp max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-2">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span>{" "}
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          {s && (
            <Link href={`/software/${s.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-orange hover:underline">
              <ProductMark s={s} size="sm" />{s.name} · {s.forWho}
            </Link>
          )}
          <h1 className="mt-5 font-display text-3xl leading-tight font-bold text-white sm:text-5xl">{b.h1}</h1>
          <p className="mt-4 text-sm text-muted">Power Pulse · <time dateTime={b.date}>{new Date(b.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></p>

          <div className="mt-8"><Body blocks={b.body} /></div>

          {s && (
            <aside className="mt-10 flex flex-col gap-4 rounded-3xl border border-white/10 bg-surface/60 p-6 sm:flex-row sm:items-center">
              <ProductMark s={s} />
              <div className="flex-1">
                <p className="font-display text-lg font-bold text-white">{s.name}</p>
                <p className="text-text-2">{s.tagline}</p>
              </div>
              <Link href={`/software/${s.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy hover:bg-white/90">
                Details & Pricing <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          )}
        </div>

        {b.faqs.length > 0 && (
          <div className="container-pp mt-14">
            <h2 className="mb-6 text-center font-display text-2xl font-bold text-white">FAQ</h2>
            <FaqList faqs={b.faqs} />
          </div>
        )}

        <div className="container-pp mt-14 max-w-3xl">
          <div className="rounded-3xl bg-gradient-to-br from-blue to-[#1a3fa6] p-8 text-center">
            <p className="font-display text-xl font-bold text-white sm:text-2xl">{b.cta}</p>
            <WaButton href={demoLink(s?.name)} size="lg" className="mt-6">Get 7 Days Free Demo on WhatsApp</WaButton>
          </div>
        </div>
      </article>

      <section className="container-pp pb-20">
        <h2 className="font-display text-xl font-bold text-white">Aur parhein</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/blog/${r.slug}`} className="block h-full rounded-2xl border border-white/10 bg-surface/60 p-5 hover:border-orange/50">
                <span className="font-semibold text-white">{r.h1}</span>
                <span className="mt-2 block text-sm text-text-2">{r.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
