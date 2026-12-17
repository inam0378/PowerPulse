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
        // Clinic Pulse Android app: serve the APK as a download with the right type
        source: "/downloads/:file(.*\\.apk)",
        headers: [
          { key: "Content-Type", value: "application/vnd.android.package-archive" },
          { key: "Content-Disposition", value: "attachment" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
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
    // App downloads: the APKs live on this repository's public "downloads" branch (no sign-in needed anywhere)
    const DL = "https://github.com/inam0378/PowerPulse/raw/downloads";
    return [
      { source: "/restopulse-tablet", destination: "/restopulse-tablet/index.html", permanent: false },
      { source: "/download/pcmr", destination: `${DL}/PCMR.apk`, permanent: false },
      { source: "/download/power-estate", destination: `${DL}/PowerEstate.apk`, permanent: false },
      // RestoPulse Offline for Windows PC (zip) and its setup guide
      { source: "/download/restopulse", destination: `${DL}/RestoPulse-Offline-1.7.4.zip`, permanent: false },
      { source: "/download/restopulse-guide", destination: `${DL}/RestoPulse-Offline-Setup-Guide.pdf`, permanent: false },
      // Old product addresses from the previous catalogue → the matching new software page
      { source: "/software/business-management", destination: "/softwares/power-vyapar", permanent: true },
      { source: "/software/pos", destination: "/softwares/power-vyapar", permanent: true },
      { source: "/software/crm", destination: "/softwares", permanent: true },
      { source: "/software/hr-payroll", destination: "/softwares", permanent: true },
      { source: "/software/construction-rental", destination: "/softwares/pcmr", permanent: true },
      { source: "/software/pharmacy", destination: "/softwares/clinic-pulse", permanent: true },
      { source: "/software/restaurant", destination: "/softwares/resto-pulse", permanent: true },
      { source: "/offline-vs-online", destination: "/why-us", permanent: true },
      { source: "/license", destination: "/why-us", permanent: true },
      // Product pages moved from /software to /softwares
      { source: "/software", destination: "/softwares", permanent: true },
      { source: "/software/:slug", destination: "/softwares/:slug", permanent: true },
    ];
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
