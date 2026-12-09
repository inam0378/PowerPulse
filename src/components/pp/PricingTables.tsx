"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import clsx from "clsx";
import { PLAN_FEATURES, PLAN_META, SOFTWARES, formatPKR, softwareBySlug, type Mode, type PlanKey } from "@/lib/catalog";
import { licenseLink } from "@/lib/site";
import { ProductMark } from "./ProductMark";
import { WaButton, WhatsAppIcon } from "./WhatsApp";

const KEYS: PlanKey[] = ["starter", "business", "premium"];

export function PricingTables({ slug: initialSlug = SOFTWARES[0].slug, showSelector = false }: { slug?: string; showSelector?: boolean }) {
  const [mode, setMode] = useState<Mode>("offline");
  const [slug, setSlug] = useState(initialSlug);
  const s = softwareBySlug(slug) ?? SOFTWARES[0];
  const modeLabel = mode === "offline" ? "Offline - One Time" : "Online - Monthly";

  return (
    <div>
      {showSelector && (
        <div className="mb-8">
          <p id="product-select-label" className="mb-3 text-center text-sm font-semibold text-text-2">Select a software</p>
          <div role="radiogroup" aria-labelledby="product-select-label" className="flex flex-wrap justify-center gap-2">
            {SOFTWARES.map((p) => (
              <button
                key={p.slug}
                type="button"
                role="radio"
                aria-checked={p.slug === slug}
                onClick={() => setSlug(p.slug)}
                className={clsx("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors", p.slug === slug ? "border-orange bg-orange text-navy" : "border-white/15 text-text-2 hover:border-white/40 hover:text-white")}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Payment type" className="inline-flex rounded-full border border-white/15 bg-surface p-1">
          {(["offline", "online"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={clsx("min-h-11 rounded-full px-5 text-sm font-semibold transition-colors sm:px-7", mode === m ? "bg-white text-navy" : "text-text-2 hover:text-white")}
            >
              {m === "offline" ? "Offline - One Time" : "Online - Monthly"}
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

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {KEYS.map((k) => {
          const meta = PLAN_META[k];
          const price = s.prices[k][mode === "offline" ? 0 : 1];
          const name = k === "premium" ? "Premium White Label" : meta.name;
          return (
            <article key={k} className={clsx("relative flex flex-col rounded-3xl border p-6 sm:p-8", meta.highlighted ? "border-orange bg-white text-navy shadow-[0_30px_60px_-30px_rgba(255,122,26,0.6)]" : "border-white/10 bg-surface/70 text-white")}>
              {meta.highlighted && <span className="absolute -top-3 left-6 rounded-full bg-orange px-3 py-1 text-xs font-bold text-navy">Most Popular</span>}
              <h3 className="font-display text-xl font-bold">{name}</h3>
              <p className={clsx("mt-1 text-sm", meta.highlighted ? "text-slate-600" : "text-text-2")}>{meta.license} · {meta.summary}</p>
              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold tracking-tight">{formatPKR(price)}</span>
                <span className={clsx("text-sm", meta.highlighted ? "text-slate-600" : "text-text-2")}>{mode === "offline" ? "one time" : "/ month"}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-[0.95rem]">
                {PLAN_FEATURES[k].map((f) => (
                  <li key={f} className="flex gap-2.5"><Check className={clsx("mt-0.5 size-5 shrink-0", meta.highlighted ? "text-orange" : "text-[#34d399]")} aria-hidden="true" />{f}</li>
                ))}
                <li className="flex gap-2.5"><Check className={clsx("mt-0.5 size-5 shrink-0", meta.highlighted ? "text-orange" : "text-[#34d399]")} aria-hidden="true" />{mode === "offline" ? "Works without internet" : "Access from anywhere + cloud backup"}</li>
              </ul>
              <a
                href={licenseLink(s.name, name, modeLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx("mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold transition-colors", meta.highlighted ? "bg-orange text-navy hover:bg-orange-2" : "bg-white/10 text-white hover:bg-white/20")}
              >
                <WhatsAppIcon className="size-4" />Buy {meta.name} License
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-surface/60 p-5 text-center sm:p-6">
        <p className="text-text-2">
          <strong className="text-white">All Packages Include License. No Hidden Charges.</strong> To Buy License, Contact on WhatsApp: <span className="font-semibold text-white">0319 4893966</span>
        </p>
        <WaButton href={licenseLink(s.name)} variant="whatsapp" className="mt-4">Get License on WhatsApp</WaButton>
      </div>
    </div>
  );
}
