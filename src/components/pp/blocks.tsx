import { Check, X } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";
import Link from "next/link";
import type { Faq } from "@/lib/catalog";
import { SITE, demoLink, licenseLink } from "@/lib/site";
import { WaButton } from "./WhatsApp";
import { TrustBadges } from "./offers";

export function SectionHead({ eyebrow, title, sub, center = true, as: H = "h2" }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; center?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={clsx("max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="text-sm font-semibold tracking-wider text-orange uppercase">{eyebrow}</p>}
      <H className={clsx("mt-3 font-display font-bold text-white", H === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>{title}</H>
      {sub && <p className="mt-4 text-lg text-text-2">{sub}</p>}
    </div>
  );
}

/** FAQ accordion using native <details> (works without JavaScript); the plus turns into a minus when open. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="faq group rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-5 backdrop-blur transition-[border-color,box-shadow] open:border-orange/50 open:shadow-[0_20px_50px_-25px_rgba(255,107,0,0.5)] sm:px-6">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
            <h3 className="text-base sm:text-lg">{f.q}</h3>
            <span aria-hidden="true" className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.08] transition-colors group-open:bg-orange">
              <span className="absolute h-0.5 w-3.5 rounded bg-orange-2 group-open:bg-navy" />
              <span className="absolute h-3.5 w-0.5 rounded bg-orange-2 transition-transform duration-300 group-open:rotate-90 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="pb-5 text-text-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const OFFLINE_POINTS = ["One-time payment", "Works without internet", "Data stays in your device", "No monthly fee", "Updates with a new license"];
export const ONLINE_POINTS = ["Monthly / yearly fee", "Access from anywhere", "Data backed up on a secure server", "Free monthly updates", "Multi-branch access"];

const ROWS: [string, string | boolean, string | boolean][] = [
  ["Payment", "One-time", "Monthly / yearly"],
  ["Works without internet", true, false],
  ["Access from anywhere (phone, office, home)", false, true],
  ["Where your data is kept", "On your device", "Secure cloud server"],
  ["Automatic backup", "Manual / on device", true],
  ["Updates", "With a new license", "Free every month"],
  ["Multi-branch access", false, true],
  ["Monthly fee", "None", "Small monthly fee"],
];

export function OfflineOnlineTable({ product }: { product?: string }) {
  const cell = (v: string | boolean) =>
    typeof v === "boolean"
      ? v ? <Check className="mx-auto size-5 text-[#34d399]" aria-label="Yes" /> : <X className="mx-auto size-5 text-muted" aria-label="No" />
      : <span>{v}</span>;
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
        <caption className="sr-only">{product ? `${product} Offline vs Online comparison` : "Offline vs Online comparison"}</caption>
        <thead>
          <tr className="bg-surface">
            <th scope="col" className="p-4 font-semibold text-text-2">Feature</th>
            <th scope="col" className="p-4 text-center font-semibold text-white">Offline</th>
            <th scope="col" className="p-4 text-center font-semibold text-orange">Online</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, off, on]) => (
            <tr key={label} className="border-t border-white/10">
              <th scope="row" className="p-4 font-medium text-white">{label}</th>
              <td className="p-4 text-center text-text-2">{cell(off)}</td>
              <td className="p-4 text-center text-text-2">{cell(on)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CtaBand({ title = "Get Your License on WhatsApp", sub = "Start with a 7 days free demo with your business name. Launch offer prices, no hidden charges.", product }: { title?: string; sub?: string; product?: string }) {
  return (
    <section className="container-pp py-16 sm:py-20">
      <div data-reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] px-6 py-12 text-center sm:px-12 sm:py-16">
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 animate-orb rounded-full bg-orange/45 blur-[90px]" />
        <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-60" />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{sub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <WaButton href={licenseLink(product)} size="lg">Get License on WhatsApp</WaButton>
            <WaButton href={demoLink(product)} size="lg" variant="outline">Get 7 Days Free Demo</WaButton>
          </div>
        </div>
      </div>
      <TrustBadges compact className="mt-6" />
    </section>
  );
}

/** Visible breadcrumb trail plus BreadcrumbList schema. */
export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE.url}${it.href === "/" ? "" : it.href}` })),
  };
  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-2">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true" className="text-muted">/</span>}
              {i === all.length - 1 ? <span aria-current="page" className="text-white">{it.name}</span> : <Link href={it.href} className="hover:text-white">{it.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Animated background: drifting orbs, faint grid, parallax layer. */
export function Backdrop({ variant = "hero" }: { variant?: "hero" | "soft" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="grid-lines absolute inset-0" />
      <div data-parallax="0.25" className="absolute -top-40 left-[10%] h-[480px] w-[640px] animate-orb rounded-full bg-[#2563eb]/30 blur-[120px]" />
      <div data-parallax="0.15" className="absolute top-32 -right-24 size-96 animate-orb rounded-full bg-[#ff6b00]/20 blur-[110px] [animation-delay:-6s]" />
      {variant === "hero" && <div className="absolute bottom-0 left-1/3 size-80 animate-orb rounded-full bg-[#3b82f6]/15 blur-[100px] [animation-delay:-11s]" />}
    </div>
  );
}

/** Small trust chips: shown near the CTA on every page. */
export function TrustChips({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-2 ${className}`}>
      {["100% Licensed - No Cracks", "No Hidden Charges", "7 Days Free Demo", "WhatsApp Support", "Made in Pakistan"].map((t) => (
        <li key={t} className="flex items-center gap-1.5"><Check className="size-4 text-[#34d399]" aria-hidden="true" />{t}</li>
      ))}
    </ul>
  );
}
