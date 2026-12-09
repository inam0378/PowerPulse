import { ImageResponse } from "next/og";

export const alt = "Power Pulse - Business Software in Pakistan. 7 licensed softwares, Offline + Online.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "radial-gradient(circle at 80% 30%, #2563EB 0%, #0A1128 60%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 700 }}>
          <svg width="72" height="72" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="9" fill="#111C3F" stroke="#FF6B00" strokeWidth="1.5" /><path d="M5 17h5l2.5-6 4 11 3-8 1.8 3H27" fill="none" stroke="#FF6B00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Power Pulse
        </div>
        <div style={{ fontSize: 70, fontWeight: 700, marginTop: 44, lineHeight: 1.05, letterSpacing: -2 }}>Business Software in Pakistan</div>
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5, color: "#FF9A3D" }}>One Group. 7 Powerful Softwares.</div>
        <div style={{ fontSize: 30, marginTop: 34, color: "#B7C3DD" }}>Offline + Online + Licensed · WhatsApp 0319 4893966 · powerpulse.pk</div>
      </div>
    ),
    size,
  );
}
