import type { MetadataRoute } from "next";
import { SOFTWARES } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const main = ["", "/software", "/pricing", "/why-us", "/about", "/contact"].map((p) => ({
    url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8,
  }));
  const products = SOFTWARES.map((s) => ({ url: `${SITE.url}/software/${s.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 }));
  const apps = ["/apps", "/pcmr", "/power-estate", "/clinic-pulse", "/privacy"].map((p) => ({
    url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5,
  }));
  return [...main, ...products, ...apps];
}
