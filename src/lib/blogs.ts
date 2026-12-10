// Power Pulse blog. Each post's body is simple Markdown (## H2, ### H3, - lists, 1. lists, | tables |,
// [links](/path), **bold**), parsed into blocks by parseBody(). To add a post, add one object to BLOGS.

import type { Faq } from "./catalog";
import { ARTICLES } from "./blog-articles";

export type BlogCategory = "Property" | "Dairy" | "Clinic" | "Restaurant" | "Construction" | "Khata" | "Salon" | "General";
export const BLOG_CATEGORIES: BlogCategory[] = ["Property", "Dairy", "Clinic", "Restaurant", "Construction", "Khata", "Salon", "General"];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "ol" | "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  product?: string;      // software slug this post promotes
  seoTitle: string;      // <= 60 chars
  description: string;   // 150-160 chars
  keyword: string;
  h1: string;
  excerpt: string;
  date: string;          // ISO date
  body: string;          // Markdown
  faqs: Faq[];
  cta: string;
}

export interface BlogPost extends Omit<BlogArticle, "body"> {
  blocks: Block[];
  words: number;
  readingMinutes: number;
  toc: { id: string; text: string }[];
}

export const slugify = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function parseBody(md: string): Block[] {
  const out: Block[] = [];
  const lines = md.trim().split("\n");
  let para: string[] = [];
  const flush = () => { if (para.length) { out.push({ type: "p", text: para.join(" ") }); para = []; } };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { flush(); continue; }
    if (line.startsWith("## ")) { flush(); const text = line.slice(3); out.push({ type: "h2", text, id: slugify(text) }); continue; }
    if (line.startsWith("### ")) { flush(); out.push({ type: "h3", text: line.slice(4) }); continue; }
    if (/^- /.test(line) || /^\d+\. /.test(line)) {
      flush();
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i].trim()) : /^- /.test(lines[i].trim()))) {
        items.push(lines[i].trim().replace(ordered ? /^\d+\. / : /^- /, ""));
        i++;
      }
      i--;
      out.push({ type: ordered ? "ol" : "ul", items });
      continue;
    }
    if (line.startsWith("|")) {
      flush();
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^-+$/.test(c))) rows.push(cells);
        i++;
      }
      i--;
      out.push({ type: "table", head: rows[0], rows: rows.slice(1) });
      continue;
    }
    para.push(line);
  }
  flush();
  return out;
}

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|~~/g, "");

function build(a: BlogArticle): BlogPost {
  const blocks = parseBody(a.body);
  const text = [a.h1, plain(a.body), ...a.faqs.flatMap((f) => [f.q, f.a]), a.cta].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  const { body: _body, ...rest } = a;
  void _body;
  return {
    ...rest,
    blocks,
    words,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    toc: blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2").map((b) => ({ id: b.id, text: b.text })),
  };
}

export const BLOGS: BlogPost[] = ARTICLES.map(build);
export const blogBySlug = (slug: string) => BLOGS.find((b) => b.slug === slug) ?? null;
export const blogsForProduct = (productSlug: string) => BLOGS.filter((b) => b.product === productSlug);
