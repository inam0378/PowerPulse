import Link from "next/link";
import clsx from "clsx";

// One "Licenses" area for every offline app Power Pulse sells. Add a tab here for the next app.
const APPS = [
  { href: "/admin/licenses", label: "RestoPulse", hint: "laptop / tablet" },
  { href: "/admin/licenses/pcmr", label: "PCMR", hint: "material + rent" },
];

export function LicenseTabs({ active }: { active: string }) {
  return (
    <nav aria-label="Apps" className="mb-6 flex flex-wrap gap-2">
      {APPS.map((a) => (
        <Link key={a.href} href={a.href} aria-current={a.href === active ? "page" : undefined}
          className={clsx("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold",
            a.href === active ? "border-cyan bg-cyan text-bg" : "border-white/15 text-text-2 hover:text-text")}>
          {a.label}<span className={clsx("text-xs font-normal", a.href === active ? "text-bg/70" : "text-muted")}>{a.hint}</span>
        </Link>
      ))}
    </nav>
  );
}
