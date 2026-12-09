"use client";
import { useState, type FormEvent } from "react";
import { SOFTWARES } from "@/lib/catalog";
import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsApp";

const BUSINESS_TYPES = ["Property Dealer", "Construction / Material Supplier", "Shop / Store", "Dairy / Milk", "Restaurant / Cafe", "Clinic / Doctor", "Salon / Beauty Parlor", "Other"];

/** Builds a WhatsApp message from the form and opens WhatsApp. Nothing is stored on the website. */
export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    if (!name) { setError("Please enter your name."); return; }
    setError("");
    const msg = [
      "Assalam-o-Alaikum Power Pulse,",
      `Name: ${name}`,
      `Business Type: ${get("business") || "-"}`,
      `City: ${get("city") || "-"}`,
      `Software: ${get("software") || "-"}`,
      `Version: ${get("mode") || "-"}`,
      "I want 7 Days Free Demo.",
    ].join("\n");
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-white/10 bg-surface/60 p-6 sm:p-8">
      <div>
        <label htmlFor="cf-name" className="label">Name</label>
        <input id="cf-name" name="name" required autoComplete="name" className="field min-h-12" placeholder="Your name" aria-invalid={!!error} aria-describedby={error ? "cf-error" : undefined} />
        {error && <p id="cf-error" role="alert" className="mt-1.5 text-sm text-danger">{error}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-business" className="label">Business Type</label>
          <select id="cf-business" name="business" className="field min-h-12" defaultValue="">
            <option value="" disabled>Select business type</option>
            {BUSINESS_TYPES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-city" className="label">City</label>
          <input id="cf-city" name="city" autoComplete="address-level2" className="field min-h-12" placeholder="e.g. Lahore" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-software" className="label">Which Software</label>
          <select id="cf-software" name="software" className="field min-h-12" defaultValue="">
            <option value="" disabled>Select software</option>
            {SOFTWARES.map((s) => <option key={s.slug} value={s.name}>{s.name} - {s.forWho}</option>)}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <fieldset>
          <legend className="label">Offline or Online</legend>
          <div className="grid grid-cols-2 gap-2">
            {["Offline", "Online"].map((m, i) => (
              <label key={m} className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-text-2 has-[:checked]:border-orange has-[:checked]:bg-orange has-[:checked]:text-navy">
                <input type="radio" name="mode" value={m} defaultChecked={i === 0} className="sr-only" />{m}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <button type="submit" className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-[#062814] transition-colors hover:bg-[#2ee073]">
        <WhatsAppIcon />Send on WhatsApp
      </button>
      <p className="text-center text-xs text-muted">Opens WhatsApp with your details filled in. Nothing is saved on this website.</p>
    </form>
  );
}
