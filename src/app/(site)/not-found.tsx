import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOFTWARES } from "@/lib/catalog";
import { demoLink } from "@/lib/site";
import { WaButton } from "@/components/pp/WhatsApp";
import { Backdrop } from "@/components/pp/blocks";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40">
      <Backdrop />
      <div className="container-pp text-center">
        <p className="text-gradient font-display text-8xl font-bold sm:text-9xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">This page is not here</h1>
        <p className="mx-auto mt-3 max-w-md text-text-2">It may have moved. Try one of our softwares below, or ask us on WhatsApp.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <WaButton href={demoLink()} size="lg">Get 7 Days Free Demo</WaButton>
          <Link href="/" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-semibold text-white hover:border-white/50">Back to home <ArrowRight className="size-5" aria-hidden="true" /></Link>
        </div>
        <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
          {SOFTWARES.map((s) => (
            <li key={s.slug}><Link href={`/softwares/${s.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-text-2 hover:border-orange hover:text-white">{s.name}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
