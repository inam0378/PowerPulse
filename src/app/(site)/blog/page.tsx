import type { Metadata } from "next";
import { BLOGS, BLOG_CATEGORIES } from "@/lib/blogs";
import { softwareBySlug } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { BlogBrowser, type BlogCard } from "@/components/pp/BlogBrowser";
import { Backdrop, Breadcrumbs, CtaBand, JsonLd, SectionHead } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Business Software Guides for Pakistan | Power Pulse Blog" },
  description: "Business software guides for Pakistan: property, dairy, clinic, restaurant, construction, khata and salon. Offline vs online explained. Free demo on 0319 4893966.",
  alternates: { canonical: "/blog" },
};

const GENERAL = { icon: "chart", color: "#2563EB" };

export default function BlogIndex() {
  const used = BLOG_CATEGORIES.filter((c) => BLOGS.some((b) => b.category === c));
  const cards: BlogCard[] = BLOGS.map((b) => {
    const s = b.product ? softwareBySlug(b.product) : null;
    return { slug: b.slug, h1: b.h1, excerpt: b.excerpt, category: b.category, readingMinutes: b.readingMinutes, date: b.date, icon: s?.icon ?? GENERAL.icon, color: s?.color ?? GENERAL.color };
  });
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Power Pulse Blog",
    url: `${SITE.url}/blog`,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    blogPost: BLOGS.map((b) => ({ "@type": "BlogPosting", headline: b.h1, url: `${SITE.url}/blog/${b.slug}`, datePublished: b.date, author: { "@type": "Organization", name: "Power Pulse Team" } })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
          <SectionHead as="h1" eyebrow="Blog" title="Business Software Guides for Pakistan" sub="Practical guides for property dealers, milk sellers, doctors, restaurants, construction suppliers, shopkeepers and salons." />
          <div className="mt-12"><BlogBrowser posts={cards} categories={used} /></div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
