import Link from "next/link";
import clsx from "clsx";
import { APP_LIST } from "@/lib/apps";

// One "App licenses" area for every offline app Power Pulse sells (the list comes from src/lib/apps.ts).
const TABS = [
  { href: "/admin/licenses", label: "RestoPulse", hint: "laptop / tablet" },
  ...APP_LIST.map((a) => ({ href: `/admin/licenses/${a.id}`, label: a.name, hint: a.id === "pcmr" ? "material + rent" : "property" })),
];

export function LicenseTabs({ active }: { active: string }) {
  return (
    <nav aria-label="Apps" className="mb-6 flex flex-wrap gap-2">
      {TABS.map((a) => (
        <Link key={a.href} href={a.href} aria-current={a.href === active ? "page" : undefined}
          className={clsx("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold",
            a.href === active ? "border-cyan bg-cyan text-bg" : "border-white/15 text-text-2 hover:text-text")}>
          {a.label}<span className={clsx("text-xs font-normal", a.href === active ? "text-bg/70" : "text-muted")}>{a.hint}</span>
        </Link>
      ))}
    </nav>
  );
}
