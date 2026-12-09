import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Globe, Headset, Lock, MapPin, Palette, Quote, ShieldCheck, Star, WifiOff, Layers } from "lucide-react";
import { SOFTWARES } from "@/lib/catalog";
import { BLOGS } from "@/lib/blogs";
import { demoLink } from "@/lib/site";
import { prisma } from "@/lib/db";
import { ProductMark } from "@/components/pp/ProductMark";
import { WaButton, WhatsAppIcon } from "@/components/pp/WhatsApp";
import { CtaBand, SectionHead } from "@/components/pp/blocks";

// Rebuilt at most every 10 minutes, so new testimonials added in Admin show up without a redeploy.
export const revalidate = 600;

export const metadata: Metadata = {
  title: { absolute: "Business Software in Pakistan | 7 Softwares by Power Pulse" },
  description: "Power Pulse builds licensed business software in Pakistan for property dealers, construction, dairy, restaurants, clinics, shops and salons. Offline + Online.",
  alternates: { canonical: "/" },
};

const TRUST = [
  { icon: Layers, label: "7 Softwares" },
  { icon: BadgeCheck, label: "100% Licensed" },
  { icon: WifiOff, label: "Offline + Online" },
  { icon: MapPin, label: "Made in Pakistan" },
  { icon: Headset, label: "WhatsApp Support" },
];

const WHY = [
  { icon: WifiOff, title: "Offline Works Without Internet", body: "Run your business even when the internet is down. Everything works on your own device." },
  { icon: Globe, title: "Online Access From Anywhere", body: "Check sales, khata and reports from your phone, office or home, any time." },
  { icon: ShieldCheck, title: "100% Licensed Software - No Piracy", body: "Genuine, licensed software with proper support and updates. No cracked copies." },
  { icon: Palette, title: "Your Name + Your Logo - White Label", body: "With Premium, the software, bills and receipts carry your business name and logo." },
  { icon: Lock, title: "Data is 100% Yours & Secure", body: "Your business data belongs to you. Kept on your device or on a secure server." },
  { icon: Headset, title: "WhatsApp Support in Urdu + English", body: "Real people help you on WhatsApp, in the language you are comfortable with." },
];

const STEPS = [
  { title: "Contact on WhatsApp", body: "Message us at 0319 4893966 and tell us your business type." },
  { title: "Get 7 Days Free Demo With Your Name", body: "We set up the software with your business name so you can test it with real work." },
  { title: "Get Your License - Offline or Online", body: "Choose a one-time Offline license or a monthly Online plan, and start working." },
];

async function getTestimonials() {
  try {
    // Only real customer quotes. Sample / placeholder testimonials never appear on the home page.
    return await prisma.testimonial.findMany({ where: { published: true, isSample: false }, orderBy: { sortOrder: "asc" }, take: 3 });
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const testimonials = await getTestimonials();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-blue/30 blur-[120px]" />
          <div className="absolute top-40 -right-20 size-80 rounded-full bg-orange/20 blur-[100px]" />
        </div>
        <div className="container-pp grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-text-2">
              <span className="size-2 rounded-full bg-orange" aria-hidden="true" />Business software in Pakistan
            </p>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold text-white sm:text-5xl lg:text-[3.6rem]">
              One Group. <span className="text-orange">7 Powerful Softwares.</span> For Every Business in Pakistan.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-text-2 sm:text-xl">
              Power Pulse builds professional software for Property Dealers, Construction, Dairy, Restaurants, Clinics, Shops and Salons. Offline + Online + Licensed. Trusted by businesses across Pakistan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton>
              <Link href="/software" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5">
                Explore Softwares <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-surface/60 p-4 backdrop-blur sm:p-5">
              {SOFTWARES.map((s, i) => (
                <Link key={s.slug} href={`/software/${s.slug}`} className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-bg/60 p-3 transition-colors hover:border-orange/60 ${i === 6 ? "col-span-2" : ""}`}>
                  <ProductMark s={s} size="sm" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">{s.name}</span>
                    <span className="block truncate text-xs text-text-2">{s.forWho.replace(/^For /, "")}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section aria-label="Why businesses trust Power Pulse" className="border-y border-white/10 bg-bg-2">
        <ul className="container-pp grid grid-cols-2 gap-4 py-6 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST.map(({ icon: I, label }) => (
            <li key={label} className="flex items-center justify-center gap-2 text-sm font-semibold text-white sm:text-base">
              <I className="size-5 text-orange" aria-hidden="true" />{label}
            </li>
          ))}
        </ul>
      </section>

      {/* 7 softwares */}
      <section id="softwares" className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="Our 7 Softwares" title="One software for every kind of business" sub="Property, construction, khata, dairy, restaurant, clinic and salon software in Pakistan, all from one trusted group." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SOFTWARES.map((s) => (
            <article key={s.slug} className="group flex flex-col rounded-3xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-orange/50">
              <ProductMark s={s} />
              <h3 className="mt-5 font-display text-xl font-bold text-white">{s.name}</h3>
              <p className="text-sm font-medium text-orange">{s.forWho}</p>
              <p className="mt-3 flex-1 text-text-2">{s.benefit}</p>
              <Link href={`/software/${s.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-orange" aria-label={`View details of ${s.name}`}>
                View Details <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
          <article className="flex flex-col justify-between rounded-3xl bg-orange p-6 text-navy">
            <div>
              <h3 className="font-display text-xl font-bold">Not sure which one?</h3>
              <p className="mt-3 font-medium">Tell us your business on WhatsApp and we will suggest the right software.</p>
            </div>
            <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 font-semibold text-white">
              <WhatsAppIcon className="size-4" />Ask on WhatsApp
            </a>
          </article>
        </div>
      </section>

      {/* Why Power Pulse */}
      <section className="bg-white py-20 text-navy sm:py-24">
        <div className="container-pp">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-wider text-orange uppercase">Why Power Pulse?</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Built for how Pakistani businesses really work</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: I, title, body }) => (
              <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-navy text-orange"><I className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="How It Works" title="Start in 3 simple steps" />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((st, i) => (
            <li key={st.title} className="relative rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8">
              <span className="font-display text-5xl font-bold text-orange/90">{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">Step {i + 1}: {st.title}</h3>
              <p className="mt-2 text-text-2">{st.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <WaButton href={demoLink()} size="lg">Start Step 1 on WhatsApp</WaButton>
        </div>
      </section>

      {/* Testimonials: only shown once real customer quotes exist (Admin › Testimonials, "Sample content" unticked) */}
      {testimonials.length > 0 && (
        <section className="bg-bg-2 py-20 sm:py-24">
          <div className="container-pp">
            <SectionHead eyebrow="Testimonials" title="What business owners say" />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.id} className="flex flex-col rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8">
                  <Quote className="size-8 text-orange" aria-hidden="true" />
                  <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="size-4 fill-orange text-orange" aria-hidden="true" />)}
                  </div>
                  <blockquote className="mt-4 flex-1 text-lg text-white">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-text-2">{[t.role, t.company].filter(Boolean).join(", ")}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest guides from the blog */}
      <section className="container-pp py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHead center={false} eyebrow="Blog" title="Guides for Pakistani businesses" />
          <Link href="/blog" className="inline-flex items-center gap-1.5 font-semibold text-orange hover:underline">All guides <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {BLOGS.slice(0, 3).map((b) => (
            <li key={b.slug}>
              <Link href={`/blog/${b.slug}`} className="block h-full rounded-3xl border border-white/10 bg-surface/60 p-6 transition-colors hover:border-orange/50">
                <h3 className="font-display text-lg font-bold text-white">{b.h1}</h3>
                <p className="mt-2 text-text-2">{b.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Ready to digitize your business?" sub="Get a 7 days free demo with your business name today. Offline or Online, the choice is yours." />
    </>
  );
}
