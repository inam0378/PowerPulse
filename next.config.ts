import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product media can come from Vercel Blob or any HTTPS URL an admin pastes.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // RestoPulse Tablet (offline PWA): the barcode scanner may use the tablet camera
        source: "/restopulse-tablet/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" }],
      },
      {
        // PCMR web app (iPhone / browser, offline PWA). SQLite in the browser needs cross-origin isolation.
        source: "/pcmr-app/:path*",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "Service-Worker-Allowed", value: "/pcmr-app" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
        ],
      },
      {
        // the service worker and the page must always be checked for a new version
        source: "/pcmr-app/(sw.js|index.html)",
        headers: [{ key: "Cache-Control", value: "no-cache" }],
      },
    ];
  },
  async redirects() {
    // The tablet app's files use relative links, so its page must be opened inside the /restopulse-tablet/ folder.
    return [{ source: "/restopulse-tablet", destination: "/restopulse-tablet/index.html", permanent: false }];
  },
  async rewrites() {
    // PCMR web app lives at /pcmr-app (Next.js drops the trailing slash). That address, and any page inside it
    // (e.g. /pcmr-app/stock after a reload), is the same single-page app.
    return [
      { source: "/pcmr-app", destination: "/pcmr-app/index.html" },
      { source: "/pcmr-app/:path((?!.*\\.).*)", destination: "/pcmr-app/index.html" },
    ];
  },
};

export default nextConfig;
