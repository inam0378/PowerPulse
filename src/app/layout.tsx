import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { CITIES_ALL, SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

const description = "Business software in Pakistan for property dealers, construction, dairy, restaurants, clinics, shops and salons. Offline + Online. Free demo on WhatsApp 0319 4893966.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Business Software in Pakistan | 7 Softwares by Power Pulse", template: "%s | Power Pulse" },
  description,
  applicationName: "Power Pulse",
  keywords: [
    "business software in Pakistan", "property software in Pakistan", "clinic software in Pakistan", "restaurant software in Pakistan",
    "dairy software in Pakistan", "khata software in Pakistan", "construction software in Pakistan", "best software company in Pakistan", "software house in Lahore", "offline software Pakistan", "licensed software Pakistan", "Power Pulse",
  ],
  openGraph: {
    type: "website", siteName: "Power Pulse", locale: "en_PK", url: "/",
    title: "Power Pulse - Business Software in Pakistan", description, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Power Pulse - Business Software in Pakistan" }],
  },
  twitter: { card: "summary_large_image", title: "Power Pulse - Business Software in Pakistan", description, images: ["/opengraph-image"] },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0A1128", width: "device-width", initialScale: 1 };

const ORG_ID = `${SITE.url}/#organization`;
const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      slogan: SITE.tagline,
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      email: SITE.email,
      telephone: SITE.phoneIntl,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
      areaServed: { "@type": "Country", name: "Pakistan" },
      contactPoint: [{ "@type": "ContactPoint", telephone: SITE.phoneIntl, contactType: "sales", areaServed: "PK", availableLanguage: ["English", "Urdu"] }],
      sameAs: [`https://wa.me/${SITE.whatsappNumber}`],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      alternateName: "Power Pulse - Business Software in Pakistan",
      url: SITE.url,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#localbusiness`,
      name: SITE.name,
      description,
      url: SITE.url,
      image: `${SITE.url}/opengraph-image`,
      logo: `${SITE.url}/icon.svg`,
      telephone: SITE.phoneIntl,
      email: SITE.email,
      priceRange: "PKR 1,000 - 75,000",
      currenciesAccepted: "PKR",
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressRegion: "Punjab", addressCountry: "PK" },
      geo: { "@type": "GeoCoordinates", latitude: 31.5204, longitude: 74.3587 },
      areaServed: CITIES_ALL.map((c) => ({ "@type": "City", name: c })),
      parentOrganization: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll-reveal styles only hide content when they can reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
