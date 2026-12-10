"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BadgeCheck, Gift, Headset, MapPin, MessageCircle, ReceiptText, ShieldCheck, Sparkles, UserPlus } from "lucide-react";
import clsx from "clsx";
import { LOWEST, formatPKR } from "@/lib/catalog";
import { LAUNCH_OFFER, REFER_TEXT, demoLink, wa } from "@/lib/site";
import { TiltCard } from "@/components/ui/TiltCard";
import { WaButton, WhatsAppIcon } from "./WhatsApp";

const END = new Date(LAUNCH_OFFER.endsAt).getTime();

/** True until the fixed offer end time. Starts true so server HTML and first paint match. */
function useOfferLive() {
  const [live, setLive] = useState(true);
  useEffect(() => {
    const check = () => setLive(Date.now() < END);
    check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, []);
  return live;
}

const BAR_ITEMS = [
  `LAUNCH OFFER - UP TO ${LAUNCH_OFFER.maxPct}% OFF`,
  `Only for the first ${LAUNCH_OFFER.seats} customers`,
  "7 Days Free Demo",
  "WhatsApp 0319 4893966",
];

/** Orange scrolling announcement bar shown at the top of every page while the offer is live. */
export function AnnouncementBar() {
  const live = useOfferLive();
  if (!live) return null;
  const row = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      {BAR_ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-8 whitespace-nowrap">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {t}
        </span>
      ))}
    </span>
  );
  return (
    <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-[#ff6b00] to-[#ff9a3d] text-navy" aria-label={`Launch offer: up to ${LAUNCH_OFFER.maxPct}% off for the first ${LAUNCH_OFFER.seats} customers. 7 days free demo. WhatsApp 0319 4893966`}>
      <div aria-hidden="true" className="flex h-9 items-center overflow-hidden text-[0.78rem] font-bold tracking-wide">
        <div className="marquee flex">{row}{row}{row}{row}</div>
      </div>
    </a>
  );
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** "Offer ends in" timer with 3D boxes, counting down to the fixed end time. */
export function Countdown({ className }: { className?: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now !== null && now >= END) return null;
  const p = now === null ? null : parts(END - now);
  const units: [string, number | undefined][] = [["Days", p?.d], ["Hours", p?.h], ["Minutes", p?.m], ["Seconds", p?.s]];
  return (
    <div className={clsx("text-center", className)}>
      <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">Offer Ends In</p>
      <div role="timer" aria-live="off" aria-label={p ? `Offer ends in ${p.d} days ${p.h} hours` : "Offer ends soon"} className="mt-4 flex justify-center gap-2.5 [perspective:600px] sm:gap-4">
        {units.map(([label, v]) => (
          <div key={label} className="w-[4.5rem] sm:w-24">
            <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#1b2a5e] to-[#0d1633] py-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)] [transform:rotateX(14deg)] sm:py-4">
              <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-black/40" />
              <span className="font-display text-3xl font-bold text-white tabular-nums sm:text-4xl">{v === undefined ? "--" : String(v).padStart(2, "0")}</span>
            </div>
            <p className="mt-2 text-xs font-medium text-text-2">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-muted">Ends {new Date(END).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" })}, Pakistan time.</p>
    </div>
  );
}

/** Big 3D launch offer card for the home page. Hides itself when the offer ends. */
export function LaunchOfferCard() {
  const live = useOfferLive();
  if (!live) return null;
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
              <p className="mt-4 max-w-xl text-lg text-text-2">Get your free demo now. Prices go up after the launch offer ends. Software from {formatPKR(LOWEST.offline)} one time, or {formatPKR(LOWEST.monthly)} per month.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WaButton href={demoLink()} size="lg">Get 7 Days Free Demo</WaButton>
                <Link href="/pricing" className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 font-semibold text-white hover:border-white/50">See New Prices</Link>
              </div>
            </div>
            <Countdown />
          </div>
        </div>
      </TiltCard>
    </section>
  );
}

const REFER_STEPS = [
  { icon: MessageCircle, title: "Message your friend on WhatsApp", body: "Tell a business owner you know about Power Pulse." },
  { icon: UserPlus, title: "They buy a license", body: "Your friend gets their own demo and buys a license." },
  { icon: Gift, title: "Your 1 month is free", body: "Two friends who buy a license earn you one free month." },
];

/** Referral offer: refer 2 friends, get 1 month free. */
export function ReferSection() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      <div className="container-pp">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-wider text-orange-2 uppercase">Refer &amp; Earn</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Refer Friends, Get a Month Free</h2>
          <p className="mt-4 text-lg text-text-2">Bring 2 friends to Power Pulse and get 1 month completely free. There is no limit: the more friends you refer, the more free months you get.</p>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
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
        <div className="mt-10 text-center">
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
