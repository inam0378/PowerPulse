import Image from "next/image";
import clsx from "clsx";
import type { Software } from "@/lib/catalog";
import { PPIcon } from "./icons";

const SIZES = { sm: { box: "size-10 rounded-xl", icon: "size-5", px: 40 }, md: { box: "size-14 rounded-2xl", icon: "size-7", px: 56 }, lg: { box: "size-20 rounded-3xl", icon: "size-10", px: 80 } };

/** Product logo: the real logo when there is one, otherwise the product icon on its brand colour. */
export function ProductMark({ s, size = "md", className }: { s: Software; size?: keyof typeof SIZES; className?: string }) {
  const z = SIZES[size];
  const alt = `${s.name} ${s.keyword.replace(/ in Pakistan$/, "")} Pakistan`;
  if (s.logo) {
    return (
      <span className={clsx("relative grid shrink-0 place-items-center overflow-hidden bg-white ring-1 ring-white/10", z.box, className)}>
        <Image src={s.logo} alt={alt} width={z.px} height={z.px} className="size-full object-cover" />
      </span>
    );
  }
  return (
    <span role="img" aria-label={alt} className={clsx("grid shrink-0 place-items-center text-white ring-1 ring-white/10", z.box, className)} style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}cc)` }}>
      <PPIcon name={s.icon} className={z.icon} strokeWidth={2} />
    </span>
  );
}
