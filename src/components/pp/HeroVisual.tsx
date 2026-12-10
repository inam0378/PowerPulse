"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Building2, CalendarCheck, CheckCircle2, HardHat, TrendingUp, Wallet } from "lucide-react";

const PulseSphere = dynamic(() => import("./PulseSphere"), { ssr: false });

/** WebGL only on larger screens with motion allowed, started once the browser is idle (keeps LCP fast). */
function useWebGL() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!ok) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const start = () => setOn(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start);
    else setTimeout(start, 1200);
  }, []);
  return on;
}

const BARS = [38, 52, 44, 66, 58, 74, 62, 88, 70, 94, 82, 100];

function MiniCard({ icon: I, title, sub, className, delay }: { icon: typeof CheckCircle2; title: string; sub: string; className: string; delay: string }) {
  return (
    <div className={`absolute z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0d1633]/85 px-3.5 py-2.5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] backdrop-blur-md animate-float-slow ${className}`} style={{ animationDelay: delay }}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#ff6b00] to-[#ff9a3d] text-navy"><I className="size-4.5" aria-hidden="true" /></span>
      <span className="leading-tight">
        <span className="block text-[0.8rem] font-semibold text-white">{title}</span>
        <span className="block text-[0.72rem] text-text-2">{sub}</span>
      </span>
    </div>
  );
}

/** Floating glass dashboard (Power Estate + PCMR) that tilts toward the mouse. */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const webgl = useWebGL();
  const wrap = useRef<HTMLDivElement>(null);
  // Pause the WebGL scene while the hero is off screen, so scrolling the rest of the page stays smooth.
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const on = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set(e.clientX / window.innerWidth);
      py.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduce, px, py]);

  return (
    <div ref={wrap} className="relative mx-auto aspect-[1/1] w-full max-w-[560px] [perspective:1400px]" aria-hidden="true">
      {/* Backdrop: Three.js sphere + ring on desktop, CSS version everywhere else */}
      <div className="absolute inset-[-8%]">
        {webgl ? (
          <div className="absolute inset-0 animate-[fadeIn_1.2s_ease-out]"><PulseSphere active={inView} /></div>
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="absolute size-[46%] rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #7aa7ff, #2563eb 45%, #0a1128 85%)", boxShadow: "0 0 90px #2563eb88" }} />
            <div className="absolute size-[78%] animate-spin-slow rounded-full border-[3px] border-transparent [transform:rotateX(68deg)]" style={{ borderTopColor: "#ff6b00", borderRightColor: "#ff9a3d" }} />
          </div>
        )}
      </div>

      <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="absolute inset-[12%_4%_14%] [transform-style:preserve-3d]">
        <div className="h-full animate-float-slow [transform-style:preserve-3d]">
          {/* Dashboard */}
          <div className="relative h-full overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.04] p-4 shadow-[0_40px_120px_-30px_rgba(37,99,235,0.55)] backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.65rem] font-medium text-text-2">powerpulse.pk / dashboard</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#0a1128]/60 p-3">
                <p className="flex items-center gap-1.5 text-[0.7rem] text-text-2"><Building2 className="size-3.5 text-orange" />Power Estate · Deals</p>
                <p className="mt-1 font-display text-xl font-bold text-white">24</p>
                <p className="flex items-center gap-1 text-[0.65rem] text-[#34d399]"><TrendingUp className="size-3" />this month</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0a1128]/60 p-3">
                <p className="flex items-center gap-1.5 text-[0.7rem] text-text-2"><HardHat className="size-3.5 text-orange" />PCMR · Recovery</p>
                <p className="mt-1 font-display text-xl font-bold text-white">Rs 3.2L</p>
                <p className="text-[0.65rem] text-text-2">from 6 sites</p>
              </div>
            </div>

            <div className="mt-3 rounded-2xl border border-white/10 bg-[#0a1128]/60 p-3">
              <p className="text-[0.7rem] text-text-2">Monthly sales</p>
              <div className="mt-2 flex h-20 items-end gap-1.5 sm:h-24">
                {BARS.map((h, i) => (
                  <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#2563eb] to-[#60a5fa]" style={{ height: `${h}%`, opacity: 0.55 + i * 0.035 }} />
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              {[["5 Marla House", "DHA Phase 6"], ["10 Marla Plot", "Bahria Town"]].map(([t, l]) => (
                <div key={t} className="rounded-2xl border border-white/10 bg-[#0a1128]/60 p-3">
                  <div className="h-9 rounded-lg bg-gradient-to-br from-[#1e3a8a] to-[#2563eb]/40" />
                  <p className="mt-2 text-[0.72rem] font-semibold text-white">{t}</p>
                  <p className="text-[0.65rem] text-text-2">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <MiniCard icon={CheckCircle2} title="New Deal Closed" sub="Power Estate" className="-left-6 top-[16%] sm:-left-10" delay="0s" />
          <MiniCard icon={Wallet} title="Payment Received" sub="Rs. 50,000" className="-right-4 top-[42%] sm:-right-10" delay="1.2s" />
          <MiniCard icon={CalendarCheck} title="Visit Booked" sub="Today, 4:30 PM" className="-left-2 -bottom-5 sm:-left-6" delay="2.1s" />
        </div>
      </motion.div>
    </div>
  );
}
