import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { SOFTWARES } from "@/lib/catalog";
import { SITE, wa } from "@/lib/site";
import { BrandMark } from "./BrandLogo";
import { WhatsAppIcon } from "../pp/WhatsApp";

const QUICK = [
  { href: "/", label: "Home" },
  { href: "/software", label: "All Softwares" },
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
            {SOFTWARES.map((s) => <li key={s.slug}><Link href={`/software/${s.slug}`} className="inline-block py-1 text-sm text-text-2 hover:text-white">{s.name}</Link></li>)}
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
          <h2 className="font-display text-base font-semibold text-white">Power Pulse: Business Software in Pakistan</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
            <p>
              Power Pulse is a Pakistani software group that builds simple, licensed and affordable business software in Pakistan for every kind of business. Our seven softwares cover the trades that keep the country running: Power Estate is property software in Pakistan for estate agents and property dealers, PCMR is construction software in Pakistan for material suppliers and equipment rental, Power Vyapar is khata software in Pakistan for shopkeepers, Doodh Pulse is dairy software in Pakistan for milk shops and dairy farms, Resto Pulse is restaurant software in Pakistan for restaurants and cafes, Clinic Pulse is clinic software in Pakistan for doctors, and Cut Pulse is salon software for barbers and beauty parlors.
            </p>
            <p>
              Every Power Pulse software is available Offline, with a one-time payment that works without internet, or Online, with a small monthly fee and access from anywhere. All packages include a genuine license, setup with your business name and WhatsApp support in Urdu and English. We serve businesses in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar, Quetta and every city across Pakistan. Get a 7 days free demo on WhatsApp at 0319 4893966.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-pp flex flex-col gap-2 py-6 pr-20 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Power Pulse. All Rights Reserved. Licensed Software.</p>
          <p>powerpulse.pk</p>
        </div>
      </div>
    </footer>
  );
}
