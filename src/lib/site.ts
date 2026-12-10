// Company details used across the public website. Change them here and every page follows.

export const SITE = {
  name: "Power Pulse",
  tagline: "The Pulse of Your Business",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.powerpulse.pk").replace(/\/$/, ""),
  phoneDisplay: "0319 4893966",
  phoneIntl: "+92 319 4893966",
  whatsappNumber: "923194893966",
  email: "info@powerpulse.pk",
  logo: "/icon.svg",
};

export const DEMO_TEXT = "Assalam-o-Alaikum Power Pulse, I want 7 Days Free Demo";

/** wa.me link, optionally with a pre-filled message. */
export function wa(text?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const demoLink = (product?: string) => wa(product ? `${DEMO_TEXT} of ${product}` : DEMO_TEXT);
export const licenseLink = (product?: string, plan?: string, mode?: string) =>
  wa(
    `Assalam-o-Alaikum Power Pulse, I want to buy a license${product ? ` for ${product}` : ""}${plan ? ` (${plan}` : ""}${plan && mode ? `, ${mode})` : plan ? ")" : ""}. Coupon code: PULSE100`,
  );

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/softwares", label: "Softwares", mega: true },
  { href: "/pricing", label: "Pricing" },
  { href: "/why-us", label: "Why Us" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Hyderabad", "Peshawar", "Quetta"];
export const CITIES_ALL = [...CITIES, "Bahawalpur", "Sialkot", "Gujranwala", "DHA Lahore", "Bahria Town", "Johar Town", "Gulberg"];

/**
 * Launch offer: discounted prices for the first `seats` customers who send coupon `couponCode` on WhatsApp.
 * The sold count lives in Admin › Site content › "Launch offer counter" (read by /api/offer).
 * When every seat is sold, the site shows the offer as sold out; then change prices in catalog.ts.
 */
export const LAUNCH_OFFER = {
  couponCode: "PULSE100",
  maxPct: 40,   // highest real saving on any package (Power Vyapar / Doodh Pulse online)
  seats: 100,
};

export const REFER_TEXT = "Assalam-o-Alaikum Power Pulse, I want to refer a friend for a Power Pulse license.";
