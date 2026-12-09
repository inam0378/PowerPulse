import type { Metadata } from "next";
import { demoLink } from "@/lib/site";
import { WaButton } from "@/components/pp/WhatsApp";
import Link from "next/link";
import { Languages, Target, Wallet, Sparkles } from "lucide-react";
import { SOFTWARES } from "@/lib/catalog";
import { ProductMark } from "@/components/pp/ProductMark";
import { CtaBand, SectionHead, Backdrop, Breadcrumbs } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Software Company in Pakistan: About Power Pulse, Lahore" },
  description: "Power Pulse is a software company in Pakistan, based in Lahore, building simple, licensed and affordable business software. Free demo on WhatsApp 0319 4893966.",
  alternates: { canonical: "/about" },
};

const BELIEFS = [
  { icon: Sparkles, title: "Simple", body: "Software anyone at your counter can learn in a day." },
  { icon: Languages, title: "In Your Language", body: "Support in Urdu and English, and screens made for local businesses." },
  { icon: Wallet, title: "In Your Budget", body: "One-time Offline licenses and small monthly Online plans in PKR." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />
          <SectionHead as="h1" eyebrow="About Us" title="About Power Pulse: Software Company in Pakistan" />
          <div className="mt-8 flex justify-center"><WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton></div>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-lg text-text-2">
            <p>
              <strong className="text-white">Power Pulse is a Pakistani software group</strong> building simple, powerful and affordable software for local businesses.
            </p>
            <p>
              Our mission is to digitize every small and large business in Pakistan - from a small doodh shop to a big property dealer. We believe technology should be simple, in your language, and in your budget.
            </p>
          </div>
        </div>
      </section>

      <section className="container-pp pb-20">
        <div className="rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-orange text-navy"><Target className="size-6" aria-hidden="true" /></span>
            <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
          </div>
          <p className="mt-4 max-w-3xl text-lg text-text-2">To digitize every small and large business in Pakistan with software that is genuine, licensed and supported by people who speak your language.</p>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {BELIEFS.map(({ icon: I, title, body }) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-surface/60 p-6">
              <I className="size-7 text-orange" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-text-2">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg-2 py-20">
        <div className="container-pp">
          <SectionHead eyebrow="What We Build" title="One group, seven softwares" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SOFTWARES.map((s) => (
              <li key={s.slug}>
                <Link href={`/softwares/${s.slug}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/60 p-4 hover:border-orange/50">
                  <ProductMark s={s} size="sm" />
                  <span><span className="block font-semibold text-white">{s.name}</span><span className="block text-sm text-text-2">{s.forWho}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
