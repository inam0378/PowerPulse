import { ImageResponse } from "next/og";
import { BLOGS, blogBySlug } from "@/lib/blogs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Power Pulse blog article";

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> | { slug: string } }) {
  const b = blogBySlug((await params).slug);
  const title = b?.h1 ?? "Power Pulse Blog";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "radial-gradient(circle at 85% 20%, #2563EB 0%, #0A1128 62%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 700 }}>
          <svg width="60" height="60" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="9" fill="#111C3F" stroke="#FF6B00" strokeWidth="1.5" /><path d="M5 17h5l2.5-6 4 11 3-8 1.8 3H27" fill="none" stroke="#FF6B00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Power Pulse Blog
          <span style={{ marginLeft: 16, fontSize: 24, color: "#FF9A3D", border: "2px solid #FF6B00", borderRadius: 999, padding: "4px 18px" }}>{b?.category ?? "Guide"}</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }}>{title}</div>
        <div style={{ fontSize: 28, color: "#BAC6E0" }}>Free 7 days demo · WhatsApp 0319 4893966 · powerpulse.pk</div>
      </div>
    ),
    size,
  );
}
