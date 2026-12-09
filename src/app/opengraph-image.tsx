import { ImageResponse } from "next/og";

export const alt = "Power Pulse - The Pulse of Your Business. 7 business softwares for Pakistan.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 80% 30%, #1a3fa6 0%, #061029 60%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <svg width="72" height="72" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="9" fill="#0C1C44" stroke="#FF7A1A" strokeWidth="1.5" /><path d="M5 17h5l2.5-6 4 11 3-8 1.8 3H27" fill="none" stroke="#FF7A1A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Power Pulse
        </div>
        <div style={{ fontSize: 70, fontWeight: 700, marginTop: 44, lineHeight: 1.05, letterSpacing: -2 }}>One Group. 7 Powerful Softwares.</div>
        <div style={{ fontSize: 70, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#FF7A1A" }}>For Every Business in Pakistan.</div>
        <div style={{ fontSize: 30, marginTop: 34, color: "#B7C3DD" }}>Offline + Online + Licensed · WhatsApp 0319 4893966 · powerpulse.pk</div>
      </div>
    ),
    size,
  );
}
