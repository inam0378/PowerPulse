import { Check, X } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";
import type { Faq } from "@/lib/catalog";
import { demoLink, licenseLink } from "@/lib/site";
import { WaButton } from "./WhatsApp";

export function SectionHead({ eyebrow, title, sub, center = true, as: H = "h2" }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; center?: boolean; as?: "h1" | "h2" }) {
  return (
    <div className={clsx("max-w-3xl", center && "mx-auto text-center")}>
      {eyebrow && <p className="text-sm font-semibold tracking-wider text-orange uppercase">{eyebrow}</p>}
      <H className={clsx("mt-3 font-display font-bold text-white", H === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl")}>{title}</H>
      {sub && <p className="mt-4 text-lg text-text-2">{sub}</p>}
    </div>
  );
}

/** FAQ list using native <details>, so it works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-surface/60">
      {faqs.map((f) => (
        <details key={f.q} className="group px-5 py-1 sm:px-6">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
            <h3 className="text-base">{f.q}</h3>
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-orange transition-transform group-open:rotate-45">+</span>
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

export function CtaBand({ title = "Get Your License on WhatsApp", sub = "Start with a 7 days free demo with your business name. No hidden charges.", product }: { title?: string; sub?: string; product?: string }) {
  return (
    <section className="container-pp py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue to-[#1a3fa6] px-6 py-12 text-center sm:px-12 sm:py-16">
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-orange/40 blur-[90px]" />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/85">{sub}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <WaButton href={licenseLink(product)} size="lg">Get License on WhatsApp</WaButton>
            <WaButton href={demoLink(product)} size="lg" variant="outline">Get 7 Days Free Demo</WaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
