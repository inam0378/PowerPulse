"use client";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Clock, Search } from "lucide-react";
import clsx from "clsx";
import { TiltCard } from "@/components/ui/TiltCard";
import { PPIcon } from "./icons";

export type BlogCard = { slug: string; h1: string; excerpt: string; category: string; readingMinutes: number; date: string; icon: string; color: string };

function Cover({ p, big = false }: { p: BlogCard; big?: boolean }) {
  return (
    <div aria-hidden="true" className={clsx("relative overflow-hidden rounded-2xl border border-white/10 [perspective:800px]", big ? "h-56 sm:h-72" : "h-36")} style={{ background: `radial-gradient(circle at 30% 20%, ${p.color}66, transparent 60%), linear-gradient(135deg, #17255a, #0a1128)` }}>
      <div className="grid-lines absolute inset-0 opacity-70" />
      <div className="absolute inset-0 grid place-items-center">
        <span className={clsx("grid place-items-center rounded-3xl text-white shadow-[0_30px_60px_-20px_var(--c)] transition-transform duration-700 [transform:rotateX(18deg)_rotateY(-18deg)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1.06)]", big ? "size-28" : "size-16")} style={{ background: `linear-gradient(145deg, ${p.color}, ${p.color}aa)`, "--c": p.color } as CSSProperties}>
          <PPIcon name={p.icon} className={big ? "size-14" : "size-8"} />
        </span>
      </div>
      <div className="absolute -right-10 -bottom-10 size-40 rounded-full border-2 border-orange/40 [transform:rotateX(65deg)]" />
    </div>
  );
}

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function BlogBrowser({ posts, categories }: { posts: BlogCard[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "All" || p.category === cat) && (!t || `${p.h1} ${p.excerpt} ${p.category}`.toLowerCase().includes(t)));
  }, [posts, cat, q]);
  const showFeatured = cat === "All" && !q.trim();
  const [featured, ...rest] = showFeatured ? filtered : [undefined, ...filtered];

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="radiogroup" aria-label="Filter by category" className="rail -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
          {["All", ...categories].map((c) => (
            <button key={c} type="button" role="radio" aria-checked={cat === c} onClick={() => setCat(c)} className={clsx("min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors", cat === c ? "btn-orange border-transparent" : "border-white/15 text-text-2 hover:border-white/40 hover:text-white")}>
              {c}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="field min-h-12 rounded-full pl-11" />
        </label>
      </div>

      <p className="sr-only" aria-live="polite">{filtered.length} articles shown</p>

      {featured && (
        <Link href={`/blog/${featured.slug}`} className="group mt-10 block">
          <TiltCard max={4} glow="#FF6B00" className="rounded-3xl">
            <article className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-5 backdrop-blur-xl transition-colors group-hover:border-orange/50 sm:p-7 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <Cover p={featured} big />
              <div>
                <p className="text-sm font-semibold text-orange-2">Featured · {featured.category}</p>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{featured.h1}</h2>
                <p className="mt-3 text-lg text-text-2">{featured.excerpt}</p>
                <p className="mt-4 flex items-center gap-3 text-sm text-muted"><span>Power Pulse Team</span><span aria-hidden="true">·</span><span>{fmt(featured.date)}</span><span aria-hidden="true">·</span><span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />{featured.readingMinutes} min read</span></p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-orange-2">Read article <ArrowRight className="size-4" aria-hidden="true" /></span>
              </div>
            </article>
          </TiltCard>
        </Link>
      )}

      {rest.length > 0 ? (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => p && (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block h-full">
                <TiltCard max={8} glow="#FF6B00" className="rounded-3xl">
                  <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-4 backdrop-blur-xl transition-[border-color,transform] duration-300 group-hover:-translate-y-1.5 group-hover:border-orange/50">
                    <Cover p={p} />
                    <div className="flex flex-1 flex-col p-2 pt-4">
                      <p className="text-sm font-semibold text-orange-2">{p.category}</p>
                      <h2 className="mt-2 font-display text-lg font-bold text-white">{p.h1}</h2>
                      <p className="mt-2 flex-1 text-text-2">{p.excerpt}</p>
                      <p className="mt-4 flex items-center gap-2 text-xs text-muted"><span>{fmt(p.date)}</span><span aria-hidden="true">·</span><span>{p.readingMinutes} min read</span></p>
                    </div>
                  </article>
                </TiltCard>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        !featured && <p className="mt-12 text-center text-text-2">No articles match. Try another category or search word.</p>
      )}
    </div>
  );
}
