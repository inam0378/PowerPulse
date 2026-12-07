// Download details shown on /pcmr, /power-estate, /apps and the home page. Update when a new version is published.
// /download/<app> forwards to the APK on this repository's public "downloads" branch (next.config.ts), so the link
// people share stays on the Power Pulse website and nobody needs to sign in anywhere.
export const PCMR = {
  version: "1.0",
  apkUrl: "/download/pcmr",
  apkSizeMb: 52,
  apkReady: true,
  webAppUrl: "/pcmr-app",
  webReady: false,           // true once the web app is uploaded to public/pcmr-app
};

export const POWER_ESTATE = {
  version: "1.0",
  apkUrl: "/download/power-estate",
  apkSizeMb: 50,
  apkReady: true,
};
