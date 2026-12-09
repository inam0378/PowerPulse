import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { CITIES_ALL, SITE, wa } from "@/lib/site";
import { ContactForm } from "@/components/pp/ContactForm";
import { WaButton, WhatsAppIcon } from "@/components/pp/WhatsApp";
import { Backdrop, Breadcrumbs, SectionHead, TrustChips } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Contact Power Pulse: Software House in Lahore | 0319 4893966" },
  description: "Contact Power Pulse, a software house in Lahore, on WhatsApp 0319 4893966 for a 7 days free demo or to buy a license. Business software for all of Pakistan.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36">
        <Backdrop />
        <div className="container-pp">
          <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
          <SectionHead as="h1" eyebrow="Contact" title="Contact Power Pulse: Software House in Lahore" sub="The fastest way to reach us is WhatsApp. Fill the form and your details open in WhatsApp, ready to send." />
          <div className="mt-6 flex justify-center"><TrustChips className="justify-center" /></div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="space-y-5">
              <div className="relative overflow-hidden rounded-3xl bg-[#25D366] p-6 text-[#062814] shadow-[0_30px_60px_-30px_rgba(37,211,102,0.8)] sm:p-8">
                <WhatsAppIcon className="size-10" />
                <p className="mt-4 text-sm font-semibold uppercase">WhatsApp</p>
                <p className="font-display text-3xl font-bold">{SITE.phoneDisplay}</p>
                <a href={wa("Assalam-o-Alaikum Power Pulse")} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#062814] px-6 font-semibold text-white">
                  <WhatsAppIcon className="size-4" />Chat on WhatsApp
                </a>
              </div>
              <ul className="space-y-3 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-text-2 backdrop-blur">
                <li className="flex items-center gap-3"><Mail className="size-5 text-orange-2" aria-hidden="true" /><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
                <li className="flex items-center gap-3"><MapPin className="size-5 text-orange-2" aria-hidden="true" />Lahore, Pakistan · serving all of Pakistan</li>
                <li className="flex items-center gap-3"><Clock className="size-5 text-orange-2" aria-hidden="true" />Support in Urdu + English on WhatsApp</li>
              </ul>
              <WaButton href={wa("Assalam-o-Alaikum Power Pulse, I want to buy a license.")} variant="outline" className="w-full">Buy a License</WaButton>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="container-pp pb-20">
        <h2 className="font-display text-2xl font-bold text-white">Power Pulse in Lahore</h2>
        <p className="mt-2 text-text-2">Based in Lahore, with demos and support on WhatsApp for businesses in {CITIES_ALL.slice(1).join(", ")}.</p>
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
          <iframe
            title="Power Pulse location: Lahore, Pakistan on Google Maps"
            src="https://www.google.com/maps?q=Lahore,+Pakistan&z=11&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[360px] w-full border-0 [filter:grayscale(0.3)_contrast(1.05)]"
          />
        </div>
      </section>
    </>
  );
}
