import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { SITE, wa } from "@/lib/site";
import { ContactForm } from "@/components/pp/ContactForm";
import { WaButton, WhatsAppIcon } from "@/components/pp/WhatsApp";
import { SectionHead } from "@/components/pp/blocks";

export const metadata: Metadata = {
  title: { absolute: "Contact Power Pulse | WhatsApp 0319 4893966" },
  description: "Contact Power Pulse on WhatsApp 0319 4893966 for a 7 days free demo or to buy a software license. Business software for all of Pakistan.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="pt-28 pb-20 sm:pt-36">
      <div className="container-pp">
        <SectionHead as="h1" eyebrow="Contact" title="Contact Power Pulse" sub="The fastest way to reach us is WhatsApp. Fill the form and your details open in WhatsApp, ready to send." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5">
            <div className="rounded-3xl bg-[#25D366] p-6 text-[#062814] sm:p-8">
              <WhatsAppIcon className="size-10" />
              <p className="mt-4 text-sm font-semibold uppercase">WhatsApp</p>
              <p className="font-display text-3xl font-bold">{SITE.phoneDisplay}</p>
              <a href={wa("Assalam-o-Alaikum Power Pulse")} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#062814] px-6 font-semibold text-white">
                <WhatsAppIcon className="size-4" />Chat on WhatsApp
              </a>
            </div>
            <ul className="space-y-3 rounded-3xl border border-white/10 bg-surface/60 p-6 text-text-2">
              <li className="flex items-center gap-3"><Mail className="size-5 text-orange" aria-hidden="true" /><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
              <li className="flex items-center gap-3"><MapPin className="size-5 text-orange" aria-hidden="true" />Serving businesses across Pakistan</li>
              <li className="flex items-center gap-3"><Clock className="size-5 text-orange" aria-hidden="true" />Support in Urdu + English on WhatsApp</li>
            </ul>
            <WaButton href={wa("Assalam-o-Alaikum Power Pulse, I want to buy a license.")} variant="outline" className="w-full">Buy a License</WaButton>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
