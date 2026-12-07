import "server-only";
import crypto from "node:crypto";
import type { OfflineApp } from "./apps";

// Public half of the RestoPulse license key pair. The PC and tablet apps check keys against it.
export const LICENSE_PUBLIC_KEY = "MCowBQYDK2VwAyEAVho+IQcgjVHFSStEJGUa55LXYi8TYaTDCkaEZiCqc1Q=";
export const LICENSE_ENV = "RESTOPULSE_LICENSE_PRIVATE_KEY";

export type LicenseKind = "PC" | "TABLET";
export const kindOf = (code: string): LicenseKind | null => (/^RP-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code) ? "PC" : /^RT-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(code) ? "TABLET" : null);

/** The private key lives only in a Vercel environment variable, never in the code or the database. */
function privateKey(): crypto.KeyObject | null {
  let raw = (process.env[LICENSE_ENV] || "").trim();
  if (!raw) return null;
  raw = raw.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
  if (!raw.includes("BEGIN")) raw = `-----BEGIN PRIVATE KEY-----\n${raw.replace(/\s+/g, "")}\n-----END PRIVATE KEY-----\n`;
  try { return crypto.createPrivateKey(raw); } catch { return null; }
}

export function signerStatus(): "ok" | "missing" | "invalid" | "mismatch" {
  if (!(process.env[LICENSE_ENV] || "").trim()) return "missing";
  const k = privateKey();
  if (!k) return "invalid";
  const pub = crypto.createPublicKey(k).export({ type: "spki", format: "der" }).toString("base64");
  return pub === LICENSE_PUBLIC_KEY ? "ok" : "mismatch";
}

/** Same key format as the Windows License Tool (make-license.js): base64url(payload).base64url(Ed25519 signature). */
export function makeLicenseKey(p: { mc: string; name: string; dev: number; exp: string | null }) {
  const k = privateKey();
  if (!k || signerStatus() !== "ok") throw new Error("The license signing key is not set up on the server. See the setup box on this page.");
  const payload = Buffer.from(JSON.stringify({ v: 2, mc: p.mc, name: p.name, dev: p.dev, exp: p.exp, iat: new Date().toISOString().slice(0, 10) }), "utf8");
  const sig = crypto.sign(null, payload, k);
  const key = payload.toString("base64url") + "." + sig.toString("base64url");
  if (!crypto.verify(null, payload, crypto.createPublicKey({ key: Buffer.from(LICENSE_PUBLIC_KEY, "base64"), format: "der", type: "spki" }), sig)) throw new Error("Key check failed.");
  return key;
}

// ---------------------------------------------------------------- PCMR, Power Estate (offline Android apps)
// Each app has its own key pair. Keys look like "<prefix>…" (PCM1., PE1.) and work only on the phone whose device code they carry.
// Layout (same as the apps' engine/src/license.ts): version, 8-byte device id, plan, valid-until day, issued day, Ed25519 signature.


const SPKI_ED25519 = Buffer.from("302a300506032b6570032100", "hex");
const APP_EPOCH = Date.UTC(2026, 0, 1);

function appKey(app: OfflineApp): crypto.KeyObject | null {
  let raw = (process.env[app.env] || "").trim();
  if (!raw) return null;
  raw = raw.replace(/\\n/g, "\n").replace(/^"|"$/g, "");
  if (!raw.includes("BEGIN")) raw = `-----BEGIN PRIVATE KEY-----\n${raw.replace(/\s+/g, "")}\n-----END PRIVATE KEY-----\n`;
  try { return crypto.createPrivateKey(raw); } catch { return null; }
}

export function appSignerStatus(app: OfflineApp): "ok" | "missing" | "invalid" | "mismatch" {
  if (!(process.env[app.env] || "").trim()) return "missing";
  const k = appKey(app);
  if (!k) return "invalid";
  const pub = crypto.createPublicKey(k).export({ type: "spki", format: "der" }).subarray(12).toString("hex");
  return pub === app.publicHex ? "ok" : "mismatch";
}

/** "a1b2 c3d4-E5F6 0718" (or with the app name in front) → "A1B2-C3D4-E5F6-0718", or null when it is not a device code. */
export function appDeviceCode(input: string): string | null {
  const id = input.toUpperCase().replace(/^(PCMR|PE)/, "").replace(/[\s-]/g, "");
  return /^[0-9A-F]{16}$/.test(id) ? id.match(/.{4}/g)!.join("-") : null;
}

const appDay = (iso: string) => Math.round((Date.parse(iso + "T00:00:00Z") - APP_EPOCH) / 86400000);

export function makeAppKey(app: OfflineApp, p: { device: string; until: string | null; issued: string }) {
  const k = appKey(app);
  if (!k || appSignerStatus(app) !== "ok") throw new Error(`The ${app.name} signing key is not set up on the server. See the setup box on this page.`);
  const payload = Buffer.alloc(14);
  payload[0] = 1;
  Buffer.from(p.device.replace(/-/g, ""), "hex").copy(payload, 1);
  payload[9] = 1;
  const until = p.until ? appDay(p.until) : 0xffff;
  const issued = appDay(p.issued);
  if (until < 0 || until > 0xffff || issued < 0 || issued >= 0xffff) throw new Error("Date is out of range.");
  payload.writeUInt16BE(until, 10);
  payload.writeUInt16BE(issued, 12);
  const sig = crypto.sign(null, payload, k);
  const pub = crypto.createPublicKey({ key: Buffer.concat([SPKI_ED25519, Buffer.from(app.publicHex, "hex")]), format: "der", type: "spki" });
  if (!crypto.verify(null, payload, pub, sig)) throw new Error("Key check failed.");
  return app.prefix + Buffer.concat([payload, sig]).toString("base64url");
}
