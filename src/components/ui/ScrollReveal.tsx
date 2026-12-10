"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Site-wide scroll: Lenis smooth scrolling on desktop (touch devices keep native scrolling),
 * synced with GSAP ScrollTrigger, plus [data-reveal] fade-ups and [data-parallax] drift.
 *
 * Reveals never hide content that is already on screen: elements in view when the page
 * loads stay visible, and only elements further down are hidden and then revealed as
 * they approach (slightly before they enter the viewport), so nothing appears late.
 * Everything is off under prefers-reduced-motion.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  // Smooth scrolling: created once for the whole site.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: { offset: -96 },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as Window & { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // Start each new page at the top.
  useEffect(() => {
    (window as Window & { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  // Reveals and parallax, rebuilt per page.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const vh = window.innerHeight;
    const below = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
    els.filter((el) => !below.includes(el)).forEach((el) => el.classList.add("is-revealed"));

    const ctx = gsap.context(() => {
      gsap.set(below, { opacity: 0, y: 24, scale: 0.97 });
      ScrollTrigger.batch(below, {
        start: "top 96%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out", stagger: 0.05, overwrite: true,
            onComplete: () => batch.forEach((el) => { (el as HTMLElement).classList.add("is-revealed"); gsap.set(el, { clearProps: "transform,opacity" }); }),
          }),
      });
      // Parallax only on larger screens, where it reads as depth rather than jitter.
      if (window.matchMedia("(min-width: 768px)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.15;
          gsap.to(el, { yPercent: -100 * speed, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        });
      }
    });
    // Layout can shift after fonts/images load.
    const t = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => { clearTimeout(t); ctx.revert(); };
  }, [pathname]);

  return null;
}
