import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

const description = "Power Pulse builds licensed business software in Pakistan for property dealers, construction, dairy, restaurants, clinics, shops and salons. Offline + Online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Business Software in Pakistan | 7 Softwares by Power Pulse", template: "%s | Power Pulse" },
  description,
  applicationName: "Power Pulse",
  keywords: [
    "business software in Pakistan", "property software in Pakistan", "clinic software in Pakistan", "restaurant software in Pakistan",
    "dairy software in Pakistan", "khata software in Pakistan", "construction software in Pakistan", "Power Pulse",
  ],
  openGraph: {
    type: "website", siteName: "Power Pulse", locale: "en_PK", url: "/",
    title: "Power Pulse - The Pulse of Your Business", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Power Pulse - 7 business softwares for Pakistan" }],
  },
  twitter: { card: "summary_large_image", title: "Power Pulse - The Pulse of Your Business", description, images: ["/opengraph-image"] },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#061029", width: "device-width", initialScale: 1 };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  slogan: SITE.tagline,
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  areaServed: { "@type": "Country", name: "Pakistan" },
  contactPoint: [{ "@type": "ContactPoint", telephone: SITE.phoneIntl, contactType: "sales", areaServed: "PK", availableLanguage: ["English", "Urdu"] }],
  sameAs: [`https://wa.me/${SITE.whatsappNumber}`],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll-reveal styles only hide content when they can reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
