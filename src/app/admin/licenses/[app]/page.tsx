import { notFound } from "next/navigation";
import Image from "next/image";
import { KeyRound, TriangleAlert } from "lucide-react";
import { prisma } from "@/lib/db";
import { PageHeader, Empty } from "@/components/admin/PageHeader";
import { AdminForm } from "@/components/admin/AdminForm";
import { Section, Select, Text } from "@/components/admin/Fields";
import { CopyButton } from "@/components/admin/CopyButton";
import { LicenseTabs } from "@/components/admin/LicenseTabs";
import { appSignerStatus } from "@/lib/license";
import { APP_LIST, appById, type OfflineApp } from "@/lib/apps";
import { issueAppLicense } from "../actions";

export const dynamic = "force-dynamic";
export const generateStaticParams = () => APP_LIST.map((a) => ({ app: a.id }));
export async function generateMetadata({ params }: { params: Promise<{ app: string }> }) {
  const a = appById((await params).app);
  return { title: a ? `${a.name} licenses` : "Licenses" };
}

const fmt = (d: Date) => d.toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" });
const validity = (e: string | null) => (e ? `until ${new Date(e + "T12:00:00Z").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}` : "Lifetime");
const AppBadge = ({ app }: { app: OfflineApp }) => (
  <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-bold text-white" style={{ background: app.color }}>
    <Image src={app.logo} alt="" width={14} height={14} className="size-3.5 rounded-full" />{app.name}
  </span>
);
const waLink = (phone: string, text: string) => {
  let p = phone.replace(/\D/g, "");
  if (p.startsWith("0")) p = "92" + p.slice(1);
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
};

export default async function AppLicenses({ params, searchParams }: { params: Promise<{ app: string }>; searchParams: Promise<{ issued?: string; q?: string }> }) {
  const app = appById((await params).app);
  if (!app) notFound();
  const sp = await searchParams;
  const status = appSignerStatus(app);
  const q = (sp.q || "").trim();
  const [rows, issued, total] = await Promise.all([
    prisma.license.findMany({
      where: { kind: app.kind, ...(q ? { OR: [{ machineCode: { contains: q.toUpperCase() } }, { name: { contains: q, mode: "insensitive" as const } }, { phone: { contains: q } }] } : {}) },
      orderBy: { createdAt: "desc" }, take: 200,
    }),
    sp.issued ? prisma.license.findFirst({ where: { id: sp.issued, kind: app.kind } }) : null,
    prisma.license.count({ where: { kind: app.kind } }),
  ]);
  const where = app.gated ? `open ${app.name} → paste it on the first screen → Activate` : `${app.name} → More → Licence → paste it → Activate`;
  const msg = issued && `${app.name} licence for ${issued.name}\nDevice code: ${issued.machineCode}\n${validity(issued.expires)}\n\nLicence key (copy all of it; ${where}):\n${issued.key}`;

  return (
    <div className="max-w-5xl">
      <LicenseTabs active={`/admin/licenses/${app.id}`} />
      <PageHeader title={`${app.name} licenses`} description={`Keys for ${app.full}. The customer's app shows its device code${app.gated ? " on the first screen" : " under More → Licence"}; paste it here, make the key and send it back. A key works only on the phone it was made for.`} />

      {status !== "ok" && (
        <div role="alert" className="mb-8 rounded-2xl border border-warning/40 bg-warning/10 p-5 text-sm leading-relaxed">
          <p className="flex items-center gap-2 font-semibold text-warning"><TriangleAlert className="size-4" aria-hidden="true" />
            {status === "missing" ? `One-time setup: the ${app.name} signing key is not on the server yet` : status === "mismatch" ? `The signing key on the server is not the ${app.name} key` : "The signing key on the server cannot be read"}</p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-text-2">
            <li>Open the {app.name} private key file ({app.id === "pcmr" ? "PCMR-secrets.txt" : "power-estate-license-private.pem"}) and copy the 3 lines (BEGIN … END).</li>
            <li>Vercel → project <b className="text-text">power-pulse</b> → Settings → Environment Variables → Add.</li>
            <li>Name: <code className="rounded bg-white/10 px-1.5 py-0.5 text-text">{app.env}</code> · Value: paste · Environments: Production (and Preview) · Mark it <b className="text-text">Sensitive</b> · Save.</li>
            <li>Deployments → latest → ⋯ → <b className="text-text">Redeploy</b>. Then open this page again.</li>
          </ol>
          <p className="mt-3 text-text-2">The key stays only in Vercel. It is never shown on this page, saved in the database or sent to customers.</p>
        </div>
      )}

      {issued && msg && (
        <section aria-label="New license key" className="mb-8 rounded-2xl border border-success/40 bg-success/10 p-5">
          <p className="flex flex-wrap items-center gap-2 font-semibold text-success"><KeyRound className="size-4" aria-hidden="true" />License key ready <AppBadge app={app} /></p>
          <p className="mt-2 text-sm text-text-2">{issued.name} · <span className="font-mono text-text">{issued.machineCode}</span> · {validity(issued.expires)}</p>
          <textarea readOnly rows={3} value={issued.key} aria-label="License key" className="field mt-3 font-mono text-xs break-all" />
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton text={issued.key} label="Copy key" />
            <CopyButton text={msg} label="Copy message for customer" />
            {issued.phone && <a href={waLink(issued.phone, msg)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full bg-success px-4 text-sm font-semibold text-bg">Send on WhatsApp</a>}
          </div>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="min-w-0">
          <AdminForm action={issueAppLicense} submitLabel={`Make ${app.name} key`}>
            <input type="hidden" name="app" value={app.id} />
            <Section title={`New ${app.name} license`} description={`Paste the device code from the customer's ${app.name}.`}>
              <Text label="Device code" name="machineCode" required placeholder="A1B2-C3D4-E5F6-0718" className="sm:col-span-2" />
              <Text label={app.id === "pcmr" ? "Shop name" : "Agency / dealer name"} name="name" required placeholder={app.id === "pcmr" ? "e.g. Malik Building Material" : "e.g. Al-Noor Estate, DHA"} className="sm:col-span-2" />
              <Select label="Valid for" name="validity" defaultValue="12" options={[{ value: "1", label: "1 month" }, { value: "3", label: "3 months" }, { value: "6", label: "6 months" }, { value: "12", label: "1 year" }, { value: "24", label: "2 years" }, { value: "L", label: "Lifetime" }, { value: "date", label: "Until a date (below)" }]} />
              <Text label="Last valid date (only for “Until a date”)" name="until" type="date" />
              <Text label="Customer WhatsApp (optional)" name="phone" placeholder="03xx-xxxxxxx" />
              <Text label="Note (optional)" name="note" placeholder="Paid 12,000 · JazzCash · Dec" className="sm:col-span-2" />
            </Section>
          </AdminForm>
        </div>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold">Issued keys</h2>
            <p className="text-sm text-text-2">{app.name}: <b className="text-text">{total}</b></p>
          </div>
          <form className="mb-3 flex gap-2" action={`/admin/licenses/${app.id}`}>
            <input name="q" defaultValue={q} placeholder="Search code, name or phone" className="field min-w-0 flex-1" />
            <button className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm font-medium">Search</button>
          </form>
          {rows.length === 0 ? <Empty>{q ? "No license matches this search." : `No ${app.name} keys yet.`}</Empty> : (
            <ul className="glass divide-y divide-white/5 rounded-2xl">
              {rows.map((r) => (
                <li key={r.id} className="p-4">
                  <div className="flex flex-wrap items-center gap-2"><AppBadge app={app} /><b className="min-w-0 truncate">{r.name}</b></div>
                  <p className="mt-1 text-sm text-text-2"><span className="font-mono text-text">{r.machineCode}</span> · {validity(r.expires)}</p>
                  <p className="mt-0.5 text-xs text-muted">{fmt(r.createdAt)}{r.issuedBy ? ` · by ${r.issuedBy}` : ""}{r.phone ? ` · ${r.phone}` : ""}{r.note ? ` · ${r.note}` : ""}</p>
                  <div className="mt-2"><CopyButton text={r.key} label="Copy key" /></div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
