"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BadgeCheck, Gift, Headset, MapPin, MessageCircle, ReceiptText, ShieldCheck, Sparkles, Ticket, UserPlus } from "lucide-react";
import clsx from "clsx";
import { LOWEST, formatPKR } from "@/lib/catalog";
import { LAUNCH_OFFER, REFER_TEXT, demoLink, licenseLink, wa } from "@/lib/site";
import { TiltCard } from "@/components/ui/TiltCard";
import { WaButton, WhatsAppIcon } from "./WhatsApp";

type Seats = { sold: number | null; total: number };

// One request per page load, shared by every component that shows the counter.
let seatsPromise: Promise<Seats> | null = null;
function loadSeats(): Promise<Seats> {
  if (!seatsPromise) {
    seatsPromise = fetch("/api/offer")
      .then((r) => (r.ok ? r.json() : { sold: null, total: LAUNCH_OFFER.seats }))
      .catch(() => ({ sold: null, total: LAUNCH_OFFER.seats }));
  }
  return seatsPromise;
}

/** Launch licenses sold / remaining, from Admin › Site content › Launch offer counter. */
function useSeats() {
  const [seats, setSeats] = useState<Seats>({ sold: null, total: LAUNCH_OFFER.seats });
  useEffect(() => {
    let on = true;
    loadSeats().then((s) => { if (on) setSeats(s); });
    return () => { on = false; };
  }, []);
  const left = seats.sold === null ? null : Math.max(0, seats.total - seats.sold);
  return { ...seats, left, soldOut: left === 0 };
}

/** Orange scrolling announcement bar shown at the top of every page until the launch seats are sold out. */
export function AnnouncementBar() {
  const { left, soldOut } = useSeats();
  if (soldOut) return null;
  const items = [
    `LAUNCH OFFER - UP TO ${LAUNCH_OFFER.maxPct}% OFF`,
    `First ${LAUNCH_OFFER.seats} customers only`,
    ...(left !== null ? [`Only ${left} launch licenses left`] : []),
    `Coupon code ${LAUNCH_OFFER.couponCode}`,
    "7 Days Free Demo",
    "WhatsApp 0319 4893966",
  ];
  const row = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 whitespace-nowrap">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-[#ff6b00] to-[#ff9a3d] text-navy" aria-label={`Launch offer: up to ${LAUNCH_OFFER.maxPct}% off for the first ${LAUNCH_OFFER.seats} customers with coupon code ${LAUNCH_OFFER.couponCode}. 7 days free demo. WhatsApp 0319 4893966`}>
      <div aria-hidden="true" className="flex h-9 items-center overflow-hidden text-[0.78rem] font-bold tracking-wide">
        <div className="marquee flex">{row}{row}{row}{row}</div>
      </div>
    </a>
  );
}

/** "37 sold · 63 left" with 3D number boxes, a progress bar and the coupon code. */
export function SeatsCounter({ className }: { className?: string }) {
  const { sold, total, left, soldOut } = useSeats();
  const pct = sold === null ? 0 : Math.round((sold / total) * 100);
  const box = (label: string, v: number | null, hot = false) => (
    <div className="w-28 sm:w-32">
      <div className={clsx("rounded-2xl border py-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)] [transform:rotateX(14deg)] sm:py-4", hot ? "border-orange/60 bg-gradient-to-b from-[#3a2412] to-[#1b1206]" : "border-white/15 bg-gradient-to-b from-[#1b2a5e] to-[#0d1633]")}>
        <span className={clsx("font-display text-3xl font-bold tabular-nums sm:text-4xl", hot ? "text-orange-2" : "text-white")}>{v === null ? "--" : String(v).padStart(2, "0")}</span>
      </div>
      <p className="mt-2 text-xs font-medium text-text-2">{label}</p>
    </div>
  );
  return (
    <div className={clsx("mx-auto max-w-xl text-center", className)}>
      <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">{soldOut ? "Launch offer sold out" : `Launch licenses: first ${total} customers`}</p>
      <div className="mt-4 flex justify-center gap-3 [perspective:600px] sm:gap-5">
        {box("Sold", sold)}
        {box("Left", left, true)}
        {box("Total", total)}
      </div>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Launch licenses sold" aria-valuemin={0} aria-valuemax={total} aria-valuenow={sold ?? undefined}>
        <div className="h-full rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff9a3d] transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
      {!soldOut && (
        <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-text-2">
          <Ticket className="size-4 text-orange-2" aria-hidden="true" />
          Send coupon code
          <span className="rounded-lg border border-dashed border-orange/70 bg-orange/10 px-2.5 py-1 font-mono font-bold tracking-widest text-white">{LAUNCH_OFFER.couponCode}</span>
          on WhatsApp to lock your launch price.
        </p>
      )}
      <p className="mt-3 text-xs text-muted">
        Discounted prices are only for the first {total} customers. Once all {total} launch licenses are taken, the offer ends and regular prices apply.
      </p>
    </div>
  );
}

/** Big 3D launch offer card for the home page. */
export function LaunchOfferCard() {
  const { soldOut } = useSeats();
  if (soldOut) return null;
  return (
    <section className="container-pp py-16 sm:py-20">
      <TiltCard max={5} glow="#FF6B00" className="rounded-[2rem]">
        <div className="relative overflow-hidden rounded-[2rem] border border-orange/40 bg-gradient-to-br from-[#1b2a5e] via-[#111c3f] to-[#0a1128] p-8 shadow-[0_50px_120px_-40px_rgba(255,107,0,0.55)] sm:p-12">
          <div aria-hidden="true" className="absolute -top-24 -right-16 size-80 animate-orb rounded-full bg-orange/35 blur-[90px]" />
          <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-50" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-orange/50 bg-orange/10 px-3 py-1 text-xs font-bold tracking-wider text-orange-2 uppercase"><Gift className="size-3.5" aria-hidden="true" />Launch Offer</p>
              <h2 className="mt-5 font-display text-3xl leading-tight font-bold text-white sm:text-5xl">
                Up to <span className="text-gradient">{LAUNCH_OFFER.maxPct}% OFF</span> for the first {LAUNCH_OFFER.seats} customers
              </h2>
              <p className="mt-4 max-w-xl text-lg text-text-2">Get your free demo now. When the launch licenses are gone, prices go back up. Software from {formatPKR(LOWEST.offline)} one time, or {formatPKR(LOWEST.monthly)} per month.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WaButton href={licenseLink()} size="lg">Claim with {LAUNCH_OFFER.couponCode}</WaButton>
                <Link href="/pricing" className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 font-semibold text-white hover:border-white/50">See New Prices</Link>
              </div>
            </div>
            <SeatsCounter />
          </div>
        </div>
      </TiltCard>
    </section>
  );
}

const REFER_STEPS = [
  { icon: MessageCircle, title: "Message your friend on WhatsApp", body: "Tell a business owner you know about Power Pulse." },
  { icon: UserPlus, title: "They buy a license", body: "Your friend tries the demo and buys their own license." },
  { icon: Gift, title: "You get your reward", body: "As soon as their license is activated, your reward is added." },
];

/** Referral offer: Online customers earn free months, Offline customers earn a year of free support. */
export function ReferSection() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      <div className="container-pp">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">Refer &amp; Earn</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Refer Friends, Get Rewarded</h2>
          <p className="mt-4 text-lg text-text-2">Tell your friends about Power Pulse. Every time they buy a license, you earn a reward. There is no limit.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-orange/40 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-6 backdrop-blur-xl">
            <p className="text-xs font-bold tracking-wider text-orange-2 uppercase">Online (monthly) customers</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">1 month free</p>
            <p className="mt-2 text-text-2">For every 2 friends who buy a license, your next month is free. The more friends, the more free months.</p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.09] to-white/[0.02] p-6 backdrop-blur-xl">
            <p className="text-xs font-bold tracking-wider text-orange-2 uppercase">Offline (one-time) customers</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">1 year of free support</p>
            <p className="mt-2 text-text-2">When a friend you refer buys a license, you get 1 year of free support for your software.</p>
          </div>
        </div>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {REFER_STEPS.map(({ icon: I, title, body }, i) => (
            <li key={title} data-reveal>
              <TiltCard max={8} glow="#FF6B00" className="group rounded-3xl">
                <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-xl transition-colors group-hover:border-orange/50">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#ff6b00] to-[#ff9a3d] text-navy shadow-[0_16px_32px_-12px_rgba(255,107,0,0.8)] [transform:translateZ(30px)]"><I className="size-7" aria-hidden="true" /></span>
                    <span className="font-display text-5xl font-bold text-white/10">{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-text-2">{body}</p>
                </div>
              </TiltCard>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm text-muted">Rewards are added once your friend&apos;s license is activated.</p>
        <div className="mt-8 text-center">
          <a href={wa(REFER_TEXT)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#25D366] px-7 font-semibold text-[#062814] hover:bg-[#2ee073]">
            <WhatsAppIcon />WhatsApp Us to Refer
          </a>
        </div>
      </div>
    </section>
  );
}

const BADGES = [
  { icon: ShieldCheck, title: "100% Licensed Software", sub: "No cracks, no copies" },
  { icon: ReceiptText, title: "No Hidden Charges", sub: "The price you see is the price" },
  { icon: BadgeCheck, title: "7 Days Free Demo", sub: "Try it first, then buy" },
  { icon: Headset, title: "WhatsApp Support", sub: "Real people, quick replies" },
  { icon: MapPin, title: "Made in Pakistan", sub: "Built for local business" },
];

/** Five trust badges with 3D icons, used near calls to action. */
export function TrustBadges({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={clsx("grid gap-3", compact ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-2 lg:grid-cols-5", className)}>
      {BADGES.map(({ icon: I, title, sub }) => (
        <li key={title} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-left backdrop-blur">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] text-orange-2 shadow-[0_10px_22px_-10px_rgba(37,99,235,0.9),inset_0_1px_0_rgba(255,255,255,0.25)]">
            <I className="size-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-white">{title}</span>
            {!compact && <span className="mt-0.5 block text-xs text-text-2">{sub}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The "affordable, not cheap" statement. */
export function AffordableLine() {
  return (
    <p className="mx-auto max-w-3xl text-center font-display text-xl leading-snug font-semibold text-white sm:text-2xl">
      Our prices are low not because the software is light, but because we want to reach{" "}
      <span className="text-gradient">every small business in Pakistan.</span>
    </p>
  );
}
