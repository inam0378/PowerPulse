import "server-only";
import crypto from "node:crypto";

// Public halves of the license key pairs. RestoPulse (PC, tablet) uses one pair; DoodhPulse (milk shop app) has its own,
// made on the owner's phone in the mobile license maker. Private halves live only in Vercel env vars.
export const LICENSE_PUBLIC_KEY = "MCowBQYDK2VwAyEAVho+IQcgjVHFSStEJGUa55LXYi8TYaTDCkaEZiCqc1Q=";
export const LICENSE_ENV = "RESTOPULSE_LICENSE_PRIVATE_KEY";
export const MILK_PUBLIC_KEY = "MCowBQYDK2VwAyEAvU4uzKGqmXMITmDBlMD5J4uQtp9JdothcTiAZTWEdvo=";
export const MILK_ENV = "DOODHPULSE_LICENSE_PRIVATE_KEY";
type Signer = "RESTO" | "MILK";
const pubOf = (s: Signer) => (s === "MILK" ? MILK_PUBLIC_KEY : LICENSE_PUBLIC_KEY);
const envOf = (s: Signer) => (s === "MILK" ? MILK_ENV : LICENSE_ENV);

export type LicenseKind = "PC" | "TABLET" | "MILK";
export const kindOf = (code: string): LicenseKind | null => (/^RP-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code) ? "PC" : /^RT-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code) ? "TABLET" : /^MD-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code) ? "MILK" : null);

/** The private key lives only in a Vercel environment variable, never in the code or the database. */
function privateKey(s: Signer): crypto.KeyObject | null {
  let raw = (process.env[envOf(s)] || "").trim();
  if (!raw) return null;
  raw = raw.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
  if (!raw.includes("BEGIN")) raw = `-----BEGIN PRIVATE KEY-----\n${raw.replace(/\s+/g, "")}\n-----END PRIVATE KEY-----\n`;
  try { return crypto.createPrivateKey(raw); } catch { return null; }
}

export function signerStatus(s: Signer = "RESTO"): "ok" | "missing" | "invalid" | "mismatch" {
  if (!(process.env[envOf(s)] || "").trim()) return "missing";
  const k = privateKey(s);
  if (!k) return "invalid";
  const pub = crypto.createPublicKey(k).export({ type: "spki", format: "der" }).toString("base64");
  return pub === pubOf(s) ? "ok" : "mismatch";
}

/** Same key format as the Windows License Tool (make-license.js): base64url(payload).base64url(Ed25519 signature). */
export function makeLicenseKey(p: { mc: string; name: string; dev: number; exp: string | null }) {
  const s: Signer = kindOf(p.mc) === "MILK" ? "MILK" : "RESTO";
  const k = privateKey(s);
  if (!k || signerStatus(s) !== "ok") throw new Error(s === "MILK" ? `The DoodhPulse signing key is not set up on the server (${MILK_ENV}). Use the mobile license maker, or see the setup box on this page.` : "The license signing key is not set up on the server. See the setup box on this page.");
  const payload = Buffer.from(JSON.stringify({ v: 2, mc: p.mc, name: p.name, dev: p.dev, exp: p.exp, iat: new Date().toISOString().slice(0, 10) }), "utf8");
  const sig = crypto.sign(null, payload, k);
  const key = payload.toString("base64url") + "." + sig.toString("base64url");
  if (!crypto.verify(null, payload, crypto.createPublicKey({ key: Buffer.from(pubOf(s), "base64"), format: "der", type: "spki" }), sig)) throw new Error("Key check failed.");
  return key;
}
