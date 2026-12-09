import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { SOFTWARES } from "@/lib/catalog";
import { SITE, wa } from "@/lib/site";
import { BrandMark } from "./BrandLogo";
import { WhatsAppIcon } from "../pp/WhatsApp";

const QUICK = [
  { href: "/", label: "Home" },
  { href: "/softwares", label: "All Softwares" },
  { href: "/pricing", label: "Pricing" },
  { href: "/why-us", label: "Offline vs Online & License" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/apps", label: "App Downloads" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-bg-2">
      <div className="container-pp grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <p className="font-display text-lg font-bold">Power Pulse</p>
          </div>
          <p className="mt-2 text-sm font-medium text-orange">The Pulse of Your Business</p>
          <p className="mt-4 max-w-sm text-sm text-text-2">Licensed business software for property dealers, construction, dairy, restaurants, clinics, shops and salons across Pakistan. Offline + Online.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Quick Links</h2>
          <ul className="mt-4 space-y-1">
            {QUICK.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1 text-sm text-text-2 hover:text-white">{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">All 7 Softwares</h2>
          <ul className="mt-4 space-y-1">
            {SOFTWARES.map((s) => <li key={s.slug}><Link href={`/softwares/${s.slug}`} className="inline-block py-1 text-sm text-text-2 hover:text-white">{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={wa()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-text-2 hover:text-white"><WhatsAppIcon className="size-4 text-[#25D366]" />WhatsApp {SITE.phoneDisplay}</a></li>
            <li><a href={`tel:${SITE.phoneIntl.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-text-2 hover:text-white"><Phone className="size-4" aria-hidden="true" />{SITE.phoneIntl}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-text-2 hover:text-white"><Mail className="size-4" aria-hidden="true" />{SITE.email}</a></li>
          </ul>
        </div>
      </div>

      {/* SEO text */}
      <div className="border-t border-white/10">
        <div className="container-pp py-10">
          <h2 className="font-display text-base font-semibold text-white">Power Pulse: Best Business Software in Pakistan</h2>
          <div className="mt-3 grid gap-3 text-sm leading-relaxed text-muted lg:grid-cols-2 lg:gap-8">
            <p>
              Power Pulse is a Pakistani software group based in Lahore that builds simple, licensed and affordable business software in Pakistan for every kind of business. Our seven products cover the trades that keep the country running: Power Estate is <Link href="/softwares/power-estate" className="underline-offset-2 hover:text-white hover:underline">property dealer software in Pakistan</Link> for estate agents, PCMR is <Link href="/softwares/pcmr" className="underline-offset-2 hover:text-white hover:underline">construction material software in Pakistan</Link> for material suppliers and equipment rental, Power Vyapar is <Link href="/softwares/power-vyapar" className="underline-offset-2 hover:text-white hover:underline">khata book software in Pakistan</Link> for shopkeepers, Doodh Pulse is <Link href="/softwares/doodh-pulse" className="underline-offset-2 hover:text-white hover:underline">dairy software in Pakistan</Link> for milk shops and dairy farms, Resto Pulse is <Link href="/softwares/resto-pulse" className="underline-offset-2 hover:text-white hover:underline">restaurant management software in Pakistan</Link>, Clinic Pulse is <Link href="/softwares/clinic-pulse" className="underline-offset-2 hover:text-white hover:underline">clinic management software in Pakistan</Link> for doctors, and Cut Pulse is <Link href="/softwares/cut-pulse" className="underline-offset-2 hover:text-white hover:underline">salon management software in Pakistan</Link> for barbers and beauty parlors.
            </p>
            <p>
              Every Power Pulse software is available as offline software in Pakistan, with a one-time payment that works without internet, or Online, with a small monthly fee, cloud backup and access from anywhere. All packages include a genuine license, setup with your business name and WhatsApp support in Urdu and English, with no hidden charges. We serve businesses in Lahore, including DHA Lahore, Bahria Town, Johar Town and Gulberg, and in Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar, Quetta, Bahawalpur, Sialkot, Gujranwala and every city across Pakistan. Whether you run a small doodh shop, a busy restaurant, a clinic or a property office, Power Pulse gives you licensed software built for local business. Our team sets up each demo with your own business name, helps you move existing records from paper registers or old software, and stays on WhatsApp after you go live, which is why owners from single shops to multi-branch businesses choose Power Pulse as their software company in Pakistan. Get a 7 days free demo on WhatsApp at 0319 4893966, or email info@powerpulse.pk.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pp flex flex-col gap-2 py-6 pr-20 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Power Pulse. All Rights Reserved. Licensed Software.</p>
          <p>Power Pulse · Lahore, Pakistan · 0319 4893966 · powerpulse.pk</p>
        </div>
      </div>
    </footer>
  );
}
