import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Globe, Headset, Lock, MapPin, Palette, ShieldCheck, WifiOff, Layers } from "lucide-react";
import { LOWEST, SOFTWARES, formatPKR } from "@/lib/catalog";
import { PRODUCT_CONTENT } from "@/lib/product-content";
import { BLOGS } from "@/lib/blogs";
import { CITIES_ALL, LAUNCH_OFFER, demoLink } from "@/lib/site";
import { prisma } from "@/lib/db";
import { HeroVisual } from "@/components/pp/HeroVisual";
import { SoftwareCard3D, StepsTrack, TestimonialCarousel } from "@/components/pp/motion";
import { WaButton } from "@/components/pp/WhatsApp";
import { AffordableLine, LaunchOfferCard, ReferSection, TrustBadges } from "@/components/pp/offers";
import { Counter } from "@/components/ui/Counter";
import { TiltCard } from "@/components/ui/TiltCard";
import { Backdrop, CtaBand, FaqList, JsonLd, SectionHead, TrustChips, faqSchema } from "@/components/pp/blocks";

// Rebuilt at most every 10 minutes, so testimonials added in Admin show up without a redeploy.
export const revalidate = 600;

export const metadata: Metadata = {
  title: { absolute: "Affordable Business Software in Pakistan | Power Pulse" },
  description: "Affordable business software in Pakistan from Rs. 699/month: property, construction, dairy, restaurant, clinic, shop and salon. WhatsApp 0319 4893966.",
  alternates: { canonical: "/" },
};

const HEADLINE = ["One", "Group.", "7", "Powerful", "Softwares.", "For", "Every", "Business", "in", "Pakistan."];

const TRUST = [
  { icon: Layers, value: 7, suffix: "", label: "Softwares" },
  { icon: BadgeCheck, value: 100, suffix: "%", label: "Licensed" },
  { icon: WifiOff, text: "Offline + Online", label: "Your choice" },
  { icon: MapPin, text: "Made in Pakistan", label: "Lahore" },
  { icon: Headset, text: "WhatsApp Support", label: "Urdu + English" },
];

const WHY = [
  { icon: WifiOff, title: "Offline Works Without Internet", body: "Load-shedding or a weak signal never stops your work. The Offline version runs entirely on your own device." },
  { icon: Globe, title: "Online Access From Anywhere", body: "Check sales, khata, patients or deals from your phone, office or home, any time, with automatic cloud backup." },
  { icon: ShieldCheck, title: "100% Licensed Software - No Piracy", body: "Genuine, licensed software with proper support and updates. No cracked copies, no risk to your data." },
  { icon: Palette, title: "Your Name + Your Logo - White Label", body: "With Premium, the software, bills and receipts carry your business name and logo, not ours." },
  { icon: Lock, title: "Data is 100% Yours & Secure", body: "Your business data belongs to you. Kept on your device, or on a secure server that only your login can open." },
  { icon: Headset, title: "WhatsApp Support in Urdu + English", body: "Real people help you on WhatsApp, in the language you are comfortable with, from setup to daily questions." },
];

const STEPS = [
  { title: "Contact on WhatsApp", body: "Message us at 0319 4893966 and tell us your business type and city." },
  { title: "Get 7 Days Free Demo With Your Name", body: "We set up the software with your business name so you test it with real work." },
  { title: "Get Your License - Offline or Online", body: "Choose a one-time Offline license or a monthly Online plan, and start working." },
];

const HOME_FAQS = [
  { q: "What is the best business software in Pakistan for a small business?", a: "The best software is the one made for your trade. Power Pulse has seven: Power Estate for property dealers, PCMR for construction material and rent, Power Vyapar for shops, Doodh Pulse for dairy, Resto Pulse for restaurants, Clinic Pulse for clinics and Cut Pulse for salons. Tell us your business on WhatsApp and we will suggest the right one." },
  { q: "Does Power Pulse software work without internet?", a: "Yes. Every software has an Offline version with a one-time payment that runs on your own device without internet. If you want access from anywhere, choose the Online version with a small monthly fee." },
  { q: "How much does business software cost in Pakistan?", a: "With the launch offer, Power Pulse packages start from PKR 6,999 one time (Offline) or PKR 699 per month (Online), and go up to PKR 59,999 one time or PKR 4,999 per month for Premium White Label. Every package includes 100% licensed software, with no hidden charges." },
  { q: "Can I try the software before buying?", a: "Yes. Message 0319 4893966 on WhatsApp and we set up a 7 days free demo with your business name, so you can test it with real work before paying." },
  { q: "Is Power Pulse software licensed?", a: "Yes. All Power Pulse software is 100% licensed. Each license is for your own business and cannot be resold or shared. For more branches, choose the Business or Premium license." },
];

async function getTestimonials() {
  try {
    // Only real customer quotes. Sample / placeholder testimonials never appear on the public site.
    return await prisma.testimonial.findMany({ where: { published: true, isSample: false }, orderBy: { sortOrder: "asc" }, take: 6 });
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Backdrop />
        <div className="container-pp grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-text-2 backdrop-blur">
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-orange" /><span className="relative size-2 rounded-full bg-orange" /></span>
              Business software in Pakistan
            </p>
            <h1 className="mt-6 font-display text-[2.5rem] leading-[1.06] font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem]">
              {HEADLINE.map((w, i) => (
                <span key={i} className={`word-in ${i >= 2 && i <= 4 ? "text-gradient" : ""}`} style={{ animationDelay: `${i * 0.07}s` }}>{w}{i < HEADLINE.length - 1 ? " " : ""}</span>
              ))}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-text-2 sm:text-xl">
              Power Pulse builds professional software for Property Dealers, Construction, Dairy, Restaurants, Clinics, Shops and Salons. Offline + Online + Licensed. Trusted by businesses across Pakistan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WaButton href={demoLink()} size="lg">Get 7 Days Free Demo on WhatsApp</WaButton>
              <Link href="/softwares" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white backdrop-blur transition-colors hover:border-white/50 hover:bg-white/5">
                Explore Softwares <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-orange/40 bg-orange/10 px-4 py-2.5 text-sm text-white">
              <span className="font-bold text-orange-2">Launch offer: up to {LAUNCH_OFFER.maxPct}% off</span>
              <span className="text-text-2">Software from <strong className="text-white">{formatPKR(LOWEST.monthly)}/month</strong> or <strong className="text-white">{formatPKR(LOWEST.offline)} one time</strong></span>
            </p>
            <TrustChips className="mt-5" />
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Trust bar with count-up */}
      <section aria-label="Why businesses trust Power Pulse" className="border-y border-white/10 bg-white/[0.03] backdrop-blur">
        <ul className="container-pp grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
          {TRUST.map(({ icon: I, label, ...t }) => (
            <li key={label} className="flex items-center justify-center gap-3 text-center sm:text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-orange/15 text-orange-2"><I className="size-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-display text-lg font-bold text-white">
                  {"value" in t && t.value !== undefined ? <Counter value={t.value} suffix={t.suffix} /> : t.text}
                  {"value" in t && t.value !== undefined && <span className="ml-1 text-base font-semibold">{label}</span>}
                </span>
                {!("value" in t && t.value !== undefined) && <span className="block text-xs text-text-2">{label}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <LaunchOfferCard />

      {/* 7 softwares */}
      <section id="softwares" className="relative isolate overflow-hidden py-20 sm:py-28">
        <Backdrop variant="soft" />
        <div className="container-pp">
          <SectionHead eyebrow="Our 7 Softwares" title="One software for every kind of business" sub="Property, construction, khata, dairy, restaurant, clinic and salon software in Pakistan, all from one trusted group." />
        </div>
        {/* 4 on top + 3 centred below on desktop; swipe rail on mobile */}
        <div className="rail mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-2 pb-6 sm:px-6 lg:container-pp lg:flex-wrap lg:justify-center lg:overflow-visible">
          {SOFTWARES.map((s, i) => (
            <SoftwareCard3D key={s.slug} s={s} index={i} className="w-[82%] shrink-0 snap-center sm:w-[46%] lg:w-[calc(25%-15px)]" />
          ))}
        </div>
        <p className="container-pp text-center text-text-2">
          Not sure which one fits?{" "}
          <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-2 hover:underline">Ask us on WhatsApp</a> and we will suggest the right software.
        </p>
      </section>

      {/* Why Power Pulse */}
      <section className="bg-bg-2 py-20 sm:py-28">
        <div className="container-pp">
          <SectionHead eyebrow="Why Power Pulse?" title="Built for how Pakistani businesses really work" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: I, title, body }) => (
              <div key={title} data-reveal>
                <TiltCard max={8} glow="#FF6B00" className="group rounded-3xl">
                  <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-xl transition-colors group-hover:border-orange/50">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] text-orange-2 shadow-[0_16px_32px_-12px_rgba(37,99,235,0.8),inset_0_1px_0_rgba(255,255,255,0.25)] [transform:translateZ(30px)]">
                      <I className="size-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                    <p className="mt-2 text-text-2">{body}</p>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-pp py-20 sm:py-28">
        <SectionHead eyebrow="How It Works" title="Start in 3 simple steps" />
        <div className="mt-14"><StepsTrack steps={STEPS} /></div>
        <div className="mt-12 text-center"><WaButton href={demoLink()} size="lg">Start Step 1 on WhatsApp</WaButton></div>
      </section>

      <ReferSection />

      {/* Affordable, not cheap */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <AffordableLine />
          <TrustBadges className="mt-12" />
        </div>
      </section>

      {/* Long-form: business software in Pakistan */}
      <section className="bg-bg-2 py-20 sm:py-28">
        <div className="container-pp grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">About our software</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Business software in Pakistan, made for local trades</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-text-2">
              <p>Most software sold in Pakistan was designed for somewhere else. It talks about invoices and SKUs, while a Pakistani shopkeeper talks about udhar and khata, a property dealer about token money and files, and a milk seller about morning and evening milk. Power Pulse builds business software in Pakistan around the words and habits our customers already use, so there is nothing new to learn except how much time they save.</p>
              <p>Each of our seven softwares solves one trade properly instead of trying to be everything at once. A clinic needs tokens and prescriptions; a construction supplier needs truck records and site-wise khata; a salon needs appointments and staff commission. That focus is why the screens stay simple and why owners and staff pick them up within a day.</p>
              <p>Every product is licensed and comes in two versions. The Offline version is a one-time payment and runs on your own computer or phone without internet, which matters when the power goes or the signal drops. The Online version is a small monthly fee, keeps your data backed up on a secure server and lets you check your business from anywhere, including multiple branches.</p>
            </div>
          </div>
          <div data-reveal className="space-y-4">
            <h3 className="font-display text-xl font-bold text-white">Find the right software for your business</h3>
            <ul className="space-y-3">
              {SOFTWARES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/softwares/${s.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-orange/50">
                    <span>
                      <span className="block font-semibold text-white">{PRODUCT_CONTENT[s.slug].seoTitle.split(" | ")[0]}</span>
                      <span className="block text-sm text-text-2">{s.name}: {s.tagline}</span>
                    </span>
                    <ArrowRight className="size-5 shrink-0 text-orange-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="container-pp py-20 sm:py-24">
        <SectionHead eyebrow="Service Areas" title="Serving businesses across Pakistan" sub="Software setup, demos and support on WhatsApp, wherever your business is. Based in Lahore." />
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {CITIES_ALL.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"><MapPin className="size-3.5 text-orange-2" aria-hidden="true" />{c}</li>
          ))}
        </ul>
      </section>

      {/* Testimonials: only real customer quotes from Admin › Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-bg-2 py-20 sm:py-28">
          <div className="container-pp">
            <SectionHead eyebrow="Testimonials" title="What business owners say" />
            <div className="mt-12"><TestimonialCarousel items={testimonials.map((t) => ({ id: t.id, name: t.name, role: t.role ?? "", company: t.company ?? "", quote: t.quote, rating: t.rating }))} /></div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="container-pp py-20 sm:py-28">
        <SectionHead eyebrow="FAQ" title="Questions business owners ask" />
        <div className="mt-10"><FaqList faqs={HOME_FAQS} /></div>
      </section>

      {/* Latest guides from the blog */}
      <section className="bg-bg-2 py-20 sm:py-24">
        <div className="container-pp">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHead center={false} eyebrow="Blog" title="Guides for Pakistani businesses" />
            <Link href="/blog" className="inline-flex items-center gap-1.5 font-semibold text-orange-2 hover:underline">All guides <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {BLOGS.slice(0, 3).map((b) => (
              <li key={b.slug} data-reveal>
                <Link href={`/blog/${b.slug}`} className="block h-full rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-orange/50">
                  <p className="text-sm font-semibold text-orange-2">{b.category}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{b.h1}</h3>
                  <p className="mt-2 text-text-2">{b.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Ready to digitize your business?" sub="Get a 7 days free demo with your business name today. Offline or Online, the choice is yours." />
    </>
  );
}
