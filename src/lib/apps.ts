// Power Pulse's offline apps that are downloaded from this website and unlocked with a licence key.
// Add the next app here: its download page (/<slug>), its "App licenses" tab and its key format all come from this list.
// The APK files live on the public "downloads" branch of this repository, so anyone can download them without signing in;
// /download/<slug> on this website forwards there (see next.config.ts).

export type AppId = "pcmr" | "power-estate";

export interface OfflineApp {
  id: AppId;
  name: string;            // short name
  full: string;            // full name
  kind: string;            // License.kind in the database
  prefix: string;          // licence key prefix the app expects
  env: string;             // Vercel environment variable holding the private signing key
  publicHex: string;       // Ed25519 public key built into the app
  color: string;           // brand colour on the site
  logo: string;            // /public path
  apk: string;             // file name on the downloads branch
  webApp?: string;         // iPhone / browser web app, when there is one
  gated: boolean;          // true: the app does not open at all until activated; false: free trial first
}

export const DOWNLOADS = "https://github.com/inam0378/PowerPulse/raw/downloads";

export const APPS: Record<AppId, OfflineApp> = {
  pcmr: {
    id: "pcmr", name: "PCMR", full: "Power Construction Material + Rent", kind: "PCMR", prefix: "PCM1.",
    env: "PCMR_LICENSE_PRIVATE_KEY", publicHex: "5b7845f7a4a27becef4b5d7734bf7074c1f6adcf392e09e3af734c4f9d32481d",
    color: "#E0570B", logo: "/pcmr/logo.png", apk: "PCMR.apk", webApp: "/pcmr-app", gated: true,
  },
  "power-estate": {
    id: "power-estate", name: "Power Estate", full: "Power Estate — property dealer app", kind: "POWER_ESTATE", prefix: "PE1.",
    env: "POWER_ESTATE_LICENSE_PRIVATE_KEY", publicHex: "e108fa0b3e2b459afde7a719e487fd0c1bffc624de09a65263561daf24c365f3",
    color: "#C9A24E", logo: "/power-estate/logo.png", apk: "PowerEstate.apk", gated: false,
  },
};

export const APP_LIST = Object.values(APPS);
export const appById = (id: string): OfflineApp | null => (id in APPS ? APPS[id as AppId] : null);
