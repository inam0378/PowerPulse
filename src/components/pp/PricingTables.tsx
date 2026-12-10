"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Tag } from "lucide-react";
import clsx from "clsx";
import { PLAN_FEATURES, PLAN_META, SOFTWARES, formatPKR, perDay, savePct, softwareBySlug, type Mode, type PlanKey } from "@/lib/catalog";
import { licenseLink } from "@/lib/site";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProductMark } from "./ProductMark";
import { WaButton, WhatsAppIcon } from "./WhatsApp";

const KEYS: PlanKey[] = ["starter", "business", "premium"];
const MODES: { key: Mode; label: string }[] = [
  { key: "offline", label: "Offline One-Time" },
  { key: "online", label: "Online Monthly" },
];

export function PricingTables({ slug: initialSlug = SOFTWARES[0].slug, showSelector = false }: { slug?: string; showSelector?: boolean }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("offline");
  const [slug, setSlug] = useState(initialSlug);
  const s = softwareBySlug(slug) ?? SOFTWARES[0];
  const modeLabel = MODES.find((m) => m.key === mode)!.label;
  const col = mode === "offline" ? 0 : 1;

  return (
    <div>
      {showSelector && (
        <div className="mb-8">
          <p id="product-select-label" className="mb-3 text-center text-sm font-semibold text-text-2">Select a software</p>
          <div role="radiogroup" aria-labelledby="product-select-label" className="rail -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
            {SOFTWARES.map((p) => (
              <button
                key={p.slug}
                type="button"
                role="radio"
                aria-checked={p.slug === slug}
                onClick={() => setSlug(p.slug)}
                className={clsx("inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all", p.slug === slug ? "btn-orange border-transparent" : "border-white/15 text-text-2 hover:border-white/40 hover:text-white")}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sliding pill toggle */}
      <div className="flex justify-center [perspective:600px]">
        <div role="radiogroup" aria-label="Payment type" className="relative inline-flex rounded-full border border-white/15 bg-white/[0.05] p-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.4),0_14px_30px_-14px_rgba(0,0,0,0.8)] backdrop-blur [transform:rotateX(12deg)]">
          {MODES.map((m) => (
            <button key={m.key} type="button" role="radio" aria-checked={mode === m.key} onClick={() => setMode(m.key)} className={clsx("relative min-h-11 rounded-full px-5 text-sm font-semibold transition-colors sm:px-7", mode === m.key ? "text-navy" : "text-text-2 hover:text-white")}>
              {mode === m.key && (
                <motion.span layoutId="pp-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff9a3d] shadow-[0_8px_20px_-6px_rgba(255,107,0,0.8)]" />
              )}
              <span className="relative">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {showSelector && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <ProductMark s={s} size="sm" />
          <p className="font-display text-xl font-semibold text-white">{s.name} <span className="text-base font-normal text-text-2">· {s.forWho}</span></p>
        </div>
      )}

      <div className="mt-14 grid items-center gap-8 lg:grid-cols-3 lg:gap-5 [perspective:1600px]">
        {KEYS.map((k, idx) => {
          const meta = PLAN_META[k];
          const price = s.prices[k][col];
          const old = s.oldPrices[k][col];
          const pct = savePct(old, price);
          const name = k === "premium" ? "Premium White Label" : meta.name;
          const hot = !!meta.highlighted;
          return (
            <motion.div
              key={`${k}-${mode}-${s.slug}`}
              initial={reduce ? false : { rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={clsx("relative", hot && "lg:z-10 lg:scale-[1.08]")}
            >
              <TiltCard max={6} glow="#FF6B00" className="group rounded-3xl">
                <article className={clsx(
                  "relative flex h-full flex-col rounded-3xl border p-6 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-[15px] group-hover:border-orange/80 group-hover:shadow-[0_0_0_1px_rgba(255,107,0,0.45),0_40px_80px_-30px_rgba(255,107,0,0.65)] sm:p-8",
                  hot ? "border-orange bg-gradient-to-b from-[#1b2a5e] to-[#111c3f] shadow-[0_0_0_1px_rgba(255,107,0,0.5),0_40px_80px_-30px_rgba(255,107,0,0.6)]" : "border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03]",
                )}>
                  {hot && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2"><span className="btn-orange inline-block animate-badge rounded-full px-4 py-1 text-xs font-bold tracking-wider">MOST POPULAR</span></span>}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{name}</h3>
                      <p className="mt-1 text-sm text-text-2">{meta.license} · {meta.summary}</p>
                    </div>
                    {pct > 0 && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-orange/50 bg-orange/10 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-orange-2 uppercase">
                        <Tag className="size-3" aria-hidden="true" />Save {pct}%
                      </span>
                    )}
                  </div>

                  <div className="mt-6">
                    {old > price && <p className="text-sm text-muted"><span className="sr-only">Was </span><s className="decoration-orange/70 decoration-2">{formatPKR(old)}</s> <span className="ml-1 text-xs font-semibold text-orange-2">Launch offer</span></p>}
                    <p className="mt-1 font-display text-[2.6rem] leading-none font-bold tracking-tight text-white"><span className="sr-only">Now </span>{formatPKR(price)}</p>
                    <p className="mt-2 text-sm font-medium text-white/80">{mode === "offline" ? "One-Time Payment" : "Per Month"}</p>
                    <p className="mt-1 text-xs text-text-2">{mode === "online" ? `Only Rs. ${perDay(price)} per day` : "Pay once. No monthly fee."}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6 text-[0.95rem] text-white/90">
                    {[...PLAN_FEATURES[k], mode === "offline" ? "Works without internet" : "Access from anywhere + cloud backup"].map((f) => (
                      <li key={f} className="flex gap-2.5"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#34d399]/15"><Check className="size-3.5 text-[#34d399]" aria-hidden="true" /></span>{f}</li>
                    ))}
                  </ul>
                  <a
                    href={licenseLink(s.name, name, modeLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={clsx("relative z-10 mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold transition-colors", hot ? "btn-orange" : "bg-white/10 text-white hover:bg-white/20")}
                  >
                    <WhatsAppIcon className="size-4" />Get License on WhatsApp
                  </a>
                </article>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur sm:p-6">
        <p className="text-text-2">
          <strong className="text-white">All Packages Include 100% Licensed Software. No Hidden Charges.</strong> To Buy License, Contact on WhatsApp: <span className="font-semibold text-white">0319 4893966</span>
        </p>
        <WaButton href={licenseLink(s.name)} variant="whatsapp" className="mt-4">Get License on WhatsApp</WaButton>
      </div>
    </div>
  );
}
