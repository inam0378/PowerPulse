"use client";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Star } from "lucide-react";
import clsx from "clsx";
import type { Software } from "@/lib/catalog";
import { TiltCard } from "@/components/ui/TiltCard";
import { PPIcon } from "./icons";
import { WhatsAppIcon } from "./WhatsApp";

/** 3D glass software card: floats, lifts and tilts on hover, icon spins once, orange glow border. */
export function SoftwareCard3D({ s, index = 0, className }: { s: Software; index?: number; className?: string }) {
  return (
    <div className={clsx("animate-float-slow", className)} style={{ animationDelay: `${index * 0.45}s` }}>
      <TiltCard max={8} glow="#FF6B00" className="group rounded-3xl">
        <article className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.03] p-6 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-2 group-hover:border-orange/70 group-hover:shadow-[0_0_0_1px_rgba(255,107,0,0.35),0_30px_70px_-25px_rgba(255,107,0,0.55)]">
          <span
            className="grid size-14 place-items-center rounded-2xl text-white shadow-[0_14px_30px_-10px_var(--c)] transition-transform duration-700 [transform:translateZ(40px)] group-hover:[transform:translateZ(40px)_rotateY(360deg)]"
            style={{ background: `linear-gradient(145deg, ${s.color}, ${s.color}aa)`, "--c": s.color } as CSSProperties}
          >
            <PPIcon name={s.icon} className="size-7" />
          </span>
          <h3 className="mt-5 font-display text-xl font-bold text-white">{s.name}</h3>
          <p className="text-sm font-medium text-orange-2">{s.forWho}</p>
          <p className="mt-3 flex-1 text-[0.95rem] text-text-2">{s.benefit}</p>
          <Link href={`/softwares/${s.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-white after:absolute after:inset-0 group-hover:text-orange-2">
            View Details <span className="sr-only">of {s.name}, {s.keyword}</span><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </article>
      </TiltCard>
    </div>
  );
}

/** How It Works: steps joined by a dotted line with a dot travelling along it. */
export function StepsTrack({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <div className="relative">
      {/* desktop horizontal line */}
      <div aria-hidden="true" className="absolute top-8 right-[16%] left-[16%] hidden h-0 border-t-2 border-dashed border-white/20 md:block">
        <span className="absolute -top-[7px] size-3 rounded-full bg-orange shadow-[0_0_18px_#ff6b00]" style={{ animation: "dot-x 3.2s ease-in-out infinite alternate" }} />
      </div>
      {/* mobile vertical line */}
      <div aria-hidden="true" className="absolute top-8 bottom-8 left-8 w-0 border-l-2 border-dashed border-white/20 md:hidden">
        <span className="absolute -left-[7px] size-3 rounded-full bg-orange shadow-[0_0_18px_#ff6b00]" style={{ animation: "dot-y 3.2s ease-in-out infinite alternate" }} />
      </div>
      <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
        {steps.map((st, i) => (
          <li key={st.title} data-reveal className="flex gap-5 md:flex-col md:items-center md:text-center">
            <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#ff6b00] to-[#ff9a3d] font-display text-2xl font-bold text-navy shadow-[0_18px_40px_-12px_rgba(255,107,0,0.7)]">{i + 1}</span>
            <div>
              <h3 className="font-display text-xl font-bold text-white md:mt-6">Step {i + 1}: {st.title}</h3>
              <p className="mt-2 text-text-2">{st.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export type TestimonialItem = { id: string; name: string; role: string; company: string; quote: string; rating: number };

/** 3D testimonial carousel, auto-advances every 4 seconds. Only rendered with real testimonials. */
export function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  useEffect(() => {
    if (reduce || paused || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 4000);
    return () => clearInterval(t);
  }, [reduce, paused, n]);
  if (!n) return null;
  const t = items[i];
  const initials = t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div className="mx-auto max-w-3xl [perspective:1200px]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div aria-live="polite" className="relative min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.id}
            initial={reduce ? false : { opacity: 0, rotateY: -35, x: 60 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, rotateY: 35, x: -60 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.03] p-8 text-center backdrop-blur-xl sm:p-10"
          >
            <div className="flex justify-center gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, k) => <Star key={k} className={clsx("size-5", k < t.rating ? "fill-orange text-orange" : "text-white/20")} aria-hidden="true" />)}
            </div>
            <blockquote className="mt-5 text-lg text-white sm:text-xl">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-7 flex items-center justify-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#ff6b00] font-semibold text-white">{initials}</span>
              <span className="text-left">
                <span className="block font-semibold text-white">{t.name}</span>
                <span className="block text-sm text-text-2">{[t.role, t.company].filter(Boolean).join(", ")}</span>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button type="button" onClick={() => setI((i - 1 + n) % n)} className="grid size-11 place-items-center rounded-full border border-white/15 text-white hover:border-white/40" aria-label="Previous testimonial"><ChevronLeft className="size-5" /></button>
          {items.map((it, k) => (
            <button key={it.id} type="button" onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} className="grid size-6 place-items-center">
              <span className={clsx("h-2 rounded-full transition-all", k === i ? "w-6 bg-orange" : "w-2 bg-white/30")} />
            </button>
          ))}
          <button type="button" onClick={() => setI((i + 1) % n)} className="grid size-11 place-items-center rounded-full border border-white/15 text-white hover:border-white/40" aria-label="Next testimonial"><ChevronRight className="size-5" /></button>
        </div>
      )}
    </div>
  );
}

/** Share on WhatsApp, Facebook, X, LinkedIn, or copy the link. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon className="size-4" /> },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4V14h2.7v8h3.4Z" /></svg> },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: <span className="text-sm font-bold" aria-hidden="true">X</span> },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d="M6.9 8.6H3.6V20h3.3V8.6ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.5c0-3.1-1.7-5.1-4.4-5.1-1.5 0-2.5.8-3 1.6V8.6H9.8V20h3.3v-5.9c0-1.6.6-2.8 2.1-2.8 1.4 0 1.9 1.1 1.9 2.8V20h3.3v-6.5Z" /></svg> },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-text-2">Share:</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-orange hover:text-orange">
          {l.icon}
        </a>
      ))}
      <button
        type="button"
        aria-label="Copy link"
        onClick={() => { navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {}); }}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white transition-colors hover:border-orange"
      >
        {copied ? <Check className="size-4 text-[#34d399]" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
      </button>
    </div>
  );
}
