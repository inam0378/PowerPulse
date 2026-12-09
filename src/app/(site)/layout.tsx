import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WhatsAppFloat } from "@/components/pp/WhatsApp";

// No database call here, so the marketing pages can be served as fast static pages.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="relative">{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
      <ScrollReveal />
    </>
  );
}
