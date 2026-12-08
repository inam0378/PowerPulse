import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Power Pulse apps",
  description: "How PCMR, Power Estate and RestoPulse Tablet handle your data: everything stays on your own device.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: [string, string][] = [
  ["Which apps this covers", "PCMR (Power Construction Material + Rent), Power Estate and RestoPulse Tablet, made by Power Pulse, Lahore, Pakistan — the Android apps and the PCMR web app."],
  ["What the apps keep", "The records you enter (stock, sales, purchases, rentals, properties, clients, deals, payments, expenses), photos and documents you add, and your settings."],
  ["Where it is kept", "Only on your own phone or tablet. The apps have no Power Pulse server, need no account and do not send your records to us or to anyone else. They work without internet."],
  ["When something leaves your device", "Only when you choose to share it: an invoice, receipt, agreement, report, backup file or WhatsApp message goes where you send it."],
  ["Google Drive backup (PCMR, optional)", "If you choose “Connect Google Drive”, the app signs in with your Google account and saves backup files to a “PCMR Backups” folder in your own Google Drive. It uses the drive.file permission, so it can only see and change the files it created itself — never your other Drive files. Power Pulse never receives these files or your Google sign-in. You can disconnect at any time in the app (More → Backup) or in your Google Account → Security → Third-party connections."],
  ["Licence", "The device code shown in the apps is derived from your device's app identifier. It is used only to make your licence key and contains no personal information."],
  ["Permissions", "Camera and photos: to add item, property or document pictures. Notifications: reminders you set. Fingerprint / screen lock: only if you turn on App lock. None of these send data off the device."],
  ["Deleting your data", "Uninstalling the app deletes everything on the device. Backup files you saved elsewhere (for example in Google Drive) stay until you delete them."],
  ["Children", "The apps are for businesses and are not directed at children."],
  ["Changes", "If this policy changes, the new version is published on this page with a new date."],
  ["Contact", "Power Pulse, Lahore, Pakistan — through the Contact page of this website, or WhatsApp."],
];

export default function PrivacyPage() {
  return (
    <section className="container-pp pt-32 pb-24">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-text-2">Power Pulse apps · Last updated: 8 December 2026</p>
        <div className="mt-10 space-y-8">
          {SECTIONS.map(([h, p]) => (
            <div key={h}>
              <h2 className="font-display text-xl font-semibold">{h}</h2>
              <p className="mt-2 leading-relaxed text-text-2">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
