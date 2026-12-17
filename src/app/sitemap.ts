import type { MetadataRoute } from "next";
import { SOFTWARES } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { BLOGS } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const main = ["", "/softwares", "/pricing", "/why-us", "/about", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8,
  }));
  const products = SOFTWARES.map((s) => ({ url: `${SITE.url}/softwares/${s.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 }));
  const apps = ["/apps", "/restopulse", "/pcmr", "/power-estate", "/clinic-pulse", "/privacy"].map((p) => ({
    url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5,
  }));
  const blog = [
    { url: `${SITE.url}/blog`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
    ...BLOGS.map((b) => ({ url: `${SITE.url}/blog/${b.slug}`, lastModified: new Date(b.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
  return [...main, ...products, ...blog, ...apps];
}
