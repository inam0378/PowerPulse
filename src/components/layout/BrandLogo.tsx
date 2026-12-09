import Link from "next/link";

export function BrandMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#111C3F" stroke="#FF6B00" strokeWidth="1.5" />
      <path d="M5 17h5l2.5-6 4 11 3-8 1.8 3H27" fill="none" stroke="#FF6B00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Power Pulse home">
      <BrandMark />
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-tight text-white">Power Pulse</span>
        <span className="mt-0.5 block text-[0.68rem] font-medium tracking-wide text-text-2">The Pulse of Your Business</span>
      </span>
    </Link>
  );
}
