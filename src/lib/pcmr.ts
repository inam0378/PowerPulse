// Download details shown on /pcmr, /power-estate, /apps and the home page. Update when a new version is published.
// /download/<app> forwards to the APK on this repository's public "downloads" branch (next.config.ts), so the link
// people share stays on the Power Pulse website and nobody needs to sign in anywhere.
export const PCMR = {
  version: "1.0.18",
  apkUrl: "/download/pcmr",
  apkSizeMb: 50,
  apkReady: true,
  webAppUrl: "/pcmr-app",
  webReady: true,            // the web app is in public/pcmr-app (copied from the PCMR repo's web-build branch)
};

export const POWER_ESTATE = {
  version: "1.0.21",
  apkUrl: "/download/power-estate",
  apkSizeMb: 51,
  apkReady: true,
};
