import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, ListOrdered } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { BLOGS, blogBySlug, type Block } from "@/lib/blogs";
import { LOWEST, formatPKR, softwareBySlug } from "@/lib/catalog";
import { SITE, demoLink } from "@/lib/site";
import { ProductMark } from "@/components/pp/ProductMark";
import { PPIcon } from "@/components/pp/icons";
import { WaButton } from "@/components/pp/WhatsApp";
import { ShareButtons } from "@/components/pp/motion";
import { Backdrop, Breadcrumbs, FaqList, JsonLd, faqSchema } from "@/components/pp/blocks";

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
    authors: [{ name: "Power Pulse Team", url: SITE.url }],
    alternates: { canonical: `/blog/${b.slug}` },
    openGraph: { type: "article", title: b.seoTitle, description: b.description, url: `/blog/${b.slug}`, publishedTime: b.date, authors: ["Power Pulse Team"], section: b.category },
    twitter: { card: "summary_large_image", title: b.seoTitle, description: b.description },
  };
}

/** Renders [text](/link) and **bold** inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|~~([^~]+)~~/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<Link key={k++} href={m[2]} className="font-semibold text-orange-2 underline decoration-orange/40 underline-offset-4 hover:decoration-orange">{m[1]}</Link>);
    else if (m[3]) parts.push(<strong key={k++} className="font-semibold text-white">{m[3]}</strong>);
    else parts.push(<s key={k++} className="text-muted decoration-orange/70">{m[4]}</s>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((bl, i) => {
        switch (bl.type) {
          case "h2":
            return <h2 key={i} id={bl.id} className="mt-12 scroll-mt-28 font-display text-2xl font-bold text-white sm:text-3xl">{bl.text}</h2>;
          case "h3":
            return <h3 key={i} className="mt-8 font-display text-xl font-semibold text-white">{bl.text}</h3>;
          case "p":
            return <p key={i} className="mt-4 text-lg leading-relaxed text-text-2"><Inline text={bl.text} /></p>;
          case "table":
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[480px] text-left text-[0.95rem]">
                  <thead><tr className="bg-white/[0.06]">{bl.head.map((h, j) => <th key={j} scope="col" className="p-3.5 font-semibold text-white">{h}</th>)}</tr></thead>
                  <tbody>{bl.rows.map((r, j) => <tr key={j} className="border-t border-white/10">{r.map((c, n) => n === 0 ? <th key={n} scope="row" className="p-3.5 font-medium text-white">{c}</th> : <td key={n} className="p-3.5 text-text-2"><Inline text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          default: {
            const List = bl.type === "ol" ? "ol" : "ul";
            return (
              <List key={i} className={`mt-4 space-y-2.5 pl-6 text-lg text-text-2 ${bl.type === "ol" ? "list-decimal" : "list-disc"} marker:text-orange`}>
                {bl.items.map((t, j) => <li key={j} className="pl-1"><Inline text={t} /></li>)}
              </List>
            );
          }
        }
      })}
    </>
  );
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function BlogPostPage({ params }: Props) {
  const b = blogBySlug((await params).slug);
  if (!b) notFound();
  const s = b.product ? softwareBySlug(b.product) : null;
  const related = [...BLOGS.filter((o) => o.slug !== b.slug && o.category === b.category), ...BLOGS.filter((o) => o.slug !== b.slug && o.category !== b.category)].slice(0, 3);
  const url = `${SITE.url}/blog/${b.slug}`;
  const color = s?.color ?? "#2563EB";

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: b.h1,
    description: b.description,
    datePublished: b.date,
    dateModified: b.date,
    inLanguage: "en",
    keywords: b.keyword,
    articleSection: b.category,
    wordCount: b.words,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: { "@type": "Organization", name: "Power Pulse Team", url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url, logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` } },
  };

  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={faqSchema(b.faqs)} />

      <section className="relative isolate overflow-hidden pt-28 sm:pt-36">
        <Backdrop variant="soft" />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: b.h1, href: `/blog/${b.slug}` }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">{b.category}</p>
              <h1 className="mt-4 font-display text-3xl leading-tight font-bold text-white sm:text-5xl">{b.h1}</h1>
              <p className="mt-5 text-lg text-text-2">{b.excerpt}</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-2">
                <span className="font-semibold text-white">Power Pulse Team</span><span aria-hidden="true">·</span>
                <time dateTime={b.date}>{fmt(b.date)}</time><span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1"><Clock className="size-4" aria-hidden="true" />{b.readingMinutes} min read</span>
              </p>
              <div className="mt-6"><WaButton href={demoLink(s?.name)}>Get 7 Days Free Demo</WaButton></div>
            </div>
            {/* Featured 3D cover */}
            <div aria-hidden="true" className="relative h-64 overflow-hidden rounded-3xl border border-white/10 [perspective:900px] sm:h-80" style={{ background: `radial-gradient(circle at 30% 20%, ${color}70, transparent 60%), linear-gradient(135deg, #17255a, #0a1128)` }}>
              <div className="grid-lines absolute inset-0" />
              <div className="absolute size-72 animate-spin-slow rounded-full border-[3px] border-transparent [transform:rotateX(68deg)] left-1/2 top-1/2 -ml-36 -mt-36" style={{ borderTopColor: "#ff6b00", borderRightColor: "#ff9a3d" }} />
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid size-32 animate-float-slow place-items-center rounded-[2rem] text-white shadow-[0_40px_80px_-25px_var(--c)]" style={{ background: `linear-gradient(145deg, ${color}, ${color}aa)`, "--c": color } as CSSProperties}>
                  <PPIcon name={s?.icon ?? "chart"} className="size-16" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-pp grid gap-12 py-14 lg:grid-cols-[16rem_1fr] xl:grid-cols-[17rem_1fr_15rem]">
        {/* Table of contents */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Table of contents" className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
            <p className="flex items-center gap-2 text-sm font-semibold text-white"><ListOrdered className="size-4 text-orange-2" aria-hidden="true" />In this article</p>
            <ol className="mt-3 space-y-2 text-sm">
              {b.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="block text-text-2 hover:text-white">{t.text}</a></li>)}
              <li><a href="#faq" className="block text-text-2 hover:text-white">FAQ</a></li>
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <Body blocks={b.blocks} />

          {s && (
            <aside className="mt-12 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center">
              <ProductMark s={s} />
              <div className="flex-1">
                <p className="font-display text-lg font-bold text-white">{s.name}</p>
                <p className="text-text-2">{s.tagline}</p>
              </div>
              <Link href={`/softwares/${s.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-navy hover:bg-white/90">
                {s.name} details <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </aside>
          )}

          <section id="faq" className="mt-14 scroll-mt-28">
            <h2 className="mb-6 font-display text-2xl font-bold text-white sm:text-3xl">Frequently asked questions</h2>
            <FaqList faqs={b.faqs} />
          </section>

          {/* CTA box */}
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] p-8 text-center">
            <div aria-hidden="true" className="absolute -top-20 -right-20 size-60 animate-orb rounded-full bg-orange/40 blur-[80px]" />
            <p className="relative font-display text-2xl font-bold text-white">Get 7 Days Free Demo on WhatsApp 0319 4893966</p>
            <p className="relative mt-2 text-white/85">{b.cta}</p>
            <p className="relative mx-auto mt-4 inline-flex flex-wrap justify-center gap-x-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white">
              <span className="font-bold text-orange-2">Launch offer</span>
              {s ? <span>{s.name} from {formatPKR(s.prices.starter[1])}/month (was {formatPKR(s.oldPrices.starter[1])})</span> : <span>Software from {formatPKR(LOWEST.monthly)}/month or {formatPKR(LOWEST.offline)} one time</span>}
            </p>
            <WaButton href={demoLink(s?.name)} size="lg" className="relative mt-6">Get Free Demo on WhatsApp</WaButton>
          </div>

          <div className="mt-10"><ShareButtons url={url} title={b.h1} /></div>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-28 rounded-2xl border border-orange/40 bg-white/[0.04] p-5 backdrop-blur">
            <p className="font-display font-bold text-white">7 Days Free Demo</p>
            <p className="mt-2 text-sm text-text-2">Try {s ? s.name : "any software"} with your own business name before you buy.</p>
            <WaButton href={demoLink(s?.name)} className="mt-4 w-full">Get Demo</WaButton>
          </div>
        </aside>
      </div>

      <section className="container-pp pb-20">
        <h2 className="font-display text-2xl font-bold text-white">Related articles</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/blog/${r.slug}`} className="block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-orange/50">
                <span className="text-sm font-semibold text-orange-2">{r.category}</span>
                <span className="mt-2 block font-semibold text-white">{r.h1}</span>
                <span className="mt-2 block text-sm text-text-2">{r.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
