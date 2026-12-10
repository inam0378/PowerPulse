"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { SOFTWARES } from "@/lib/catalog";
import { NAV, demoLink } from "@/lib/site";
import { BrandLogo } from "./BrandLogo";
import { ProductMark } from "../pp/ProductMark";
import { WhatsAppIcon } from "../pp/WhatsApp";
import { AnnouncementBar } from "../pp/offers";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [softOpen, setSoftOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setSoftOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as Window & { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop(); else lenis?.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setSoftOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  return (
    <header className={clsx("fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200", scrolled || open ? "border-white/10 bg-navy/95 backdrop-blur-md" : "border-transparent bg-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <AnnouncementBar />
      <nav aria-label="Main" className="container-pp flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <BrandLogo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((l) =>
            "mega" in l ? (
              <li key={l.href} className="group static" onMouseLeave={() => setSoftOpen(false)}>
                <Link
                  href={l.href}
                  aria-haspopup="true"
                  aria-expanded={softOpen}
                  aria-current={active(l.href) ? "page" : undefined}
                  onMouseEnter={() => setSoftOpen(true)}
                  onFocus={() => setSoftOpen(true)}
                  className={clsx("inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors", active(l.href) ? "text-white" : "text-text-2 hover:text-white")}
                >
                  {l.label}
                  <ChevronDown className={clsx("size-4 transition-transform", softOpen && "rotate-180")} aria-hidden="true" />
                </Link>
                {/* Mega menu: 800px glass panel that flips down in 3D */}
                <div onMouseEnter={() => setSoftOpen(true)} className={clsx("absolute inset-x-0 top-full flex justify-center pt-2 [perspective:1200px]", softOpen ? "visible" : "invisible")}>
                  <div
                    className={clsx(
                      "w-[800px] max-w-[calc(100vw-2rem)] origin-top rounded-3xl border border-white/15 bg-[#0d1633]/90 p-5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.75)] backdrop-blur-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      softOpen ? "[transform:rotateX(0deg)] opacity-100" : "[transform:rotateX(-22deg)_translateY(-8px)] opacity-0",
                    )}
                  >
                    <ul className="grid grid-cols-2 gap-1.5">
                      {SOFTWARES.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/softwares/${s.slug}`} onClick={() => setSoftOpen(false)} className="group/item flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.07]">
                            <ProductMark s={s} size="sm" className="transition-transform duration-300 group-hover/item:scale-110" />
                            <span className="min-w-0">
                              <span className="block text-[0.95rem] font-semibold text-white">{s.name} <span className="font-normal text-text-2">· {s.forWho.replace(/^For /, "")}</span></span>
                              <span className="block truncate text-sm text-orange-2">{s.tagline}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="btn-orange flex h-full min-h-14 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold">
                          <WhatsAppIcon className="size-4" />Get 7 Days Free Demo
                        </a>
                      </li>
                    </ul>
                    <div className="mt-3 flex items-center justify-between border-t border-white/10 px-2 pt-3 text-sm">
                      <span className="text-text-2">Offline + Online · 100% Licensed · Made in Pakistan</span>
                      <Link href="/softwares" onClick={() => setSoftOpen(false)} className="inline-flex items-center gap-1 font-medium text-white hover:text-orange-2">
                        All softwares <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ) : (
              <li key={l.href}>
                <Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx("rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors", active(l.href) ? "text-white" : "text-text-2 hover:text-white")}>
                  {l.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="btn-orange hidden min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold lg:inline-flex">
          <WhatsAppIcon className="size-4" />Free Demo
        </a>

        <button type="button" className="grid size-11 place-items-center rounded-xl text-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="h-[calc(100dvh-6.25rem)] overflow-y-auto border-t border-white/10 bg-navy lg:hidden">
          <ul className="container-pp flex flex-col py-3">
            {NAV.map((l) =>
              "mega" in l ? (
                <li key={l.href}>
                  <button type="button" onClick={() => setSoftOpen((v) => !v)} aria-expanded={softOpen} className="flex min-h-13 w-full items-center justify-between rounded-xl px-3 text-base font-medium text-white">
                    {l.label}<ChevronDown className={clsx("size-5 transition-transform", softOpen && "rotate-180")} aria-hidden="true" />
                  </button>
                  {softOpen && (
                    <ul className="mb-2 space-y-1 pl-2">
                      {SOFTWARES.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/softwares/${s.slug}`} className="flex min-h-13 items-center gap-3 rounded-xl px-3 hover:bg-white/5">
                            <ProductMark s={s} size="sm" />
                            <span><span className="block font-semibold text-white">{s.name}</span><span className="block text-sm text-text-2">{s.forWho}</span></span>
                          </Link>
                        </li>
                      ))}
                      <li><Link href="/softwares" className="flex min-h-12 items-center px-3 text-sm font-medium text-orange">View all softwares →</Link></li>
                    </ul>
                  )}
                </li>
              ) : (
                <li key={l.href}>
                  <Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={clsx("flex min-h-13 items-center rounded-xl px-3 text-base font-medium", active(l.href) ? "bg-white/[0.07] text-white" : "text-text-2")}>{l.label}</Link>
                </li>
              ),
            )}
          </ul>
          <div className="container-pp pb-8">
            <a href={demoLink()} target="_blank" rel="noopener noreferrer" className="btn-orange flex min-h-13 items-center justify-center gap-2 rounded-full font-semibold">
              <WhatsAppIcon />Get 7 Days Free Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
