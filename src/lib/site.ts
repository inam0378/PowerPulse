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
    `Assalam-o-Alaikum Power Pulse, I want to buy a license${product ? ` for ${product}` : ""}${plan ? ` (${plan}` : ""}${plan && mode ? `, ${mode})` : plan ? ")" : ""}.`,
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
 * Launch offer. The countdown runs to a FIXED end time (it does not reset per visitor).
 * After `endsAt` passes, the announcement bar, countdown and home offer card hide themselves.
 * The struck-through old prices stay until you change prices in catalog.ts.
 */
export const LAUNCH_OFFER = {
  endsAt: "2026-12-17T00:00:00+05:00",  // end of 16 December 2026, Pakistan time
  maxPct: 40,                           // highest real saving on any package (Power Vyapar / Doodh Pulse online)
  seats: 100,                           // "first 100 customers"
};

export const REFER_TEXT = "Assalam-o-Alaikum Power Pulse, I want to refer my friends and get free months.";
