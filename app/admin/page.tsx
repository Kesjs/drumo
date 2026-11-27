import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { AdminConfigForm } from "@/components/admin-actions";
import { Panel } from "@/components/ui/primitives";
import { requireStaffUser } from "@/lib/data/require-user";
import { getAdminOverview } from "@/lib/data/store";

export const metadata = { title: "Admin · Prezentare generală" };
export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [user, data] = await Promise.all([requireStaffUser(), getAdminOverview()]);
  const pendingKyc = data.kycSubmissions.filter((k) => k.status === "pending" || k.status === "manual_review").length;
  const queuedCerts = data.certificates.filter((c) => c.status === "queued" || c.status === "held").length;

  return (
    <AdminShell userName={`${user.first_name} ${user.last_name}`}>
      <div className="space-y-6">
        <h1 className="font-cond text-3xl font-bold md:text-4xl">Panou de administrare PermiStart</h1>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Panel>
            <p className="text-xs text-mute">Candidați înscriși</p>
            <p className="mt-1 font-mono text-3xl font-bold tabular-nums">{data.candidates.length}</p>
            <Link href="/admin/candidati" className="mt-2 inline-block text-xs font-semibold text-sign underline">
              Vezi candidații
            </Link>
          </Panel>
          <Panel>
            <p className="text-xs text-mute">KYC în așteptare</p>
            <p className="mt-1 font-mono text-3xl font-bold tabular-nums">{pendingKyc}</p>
            <Link href="/admin/kyc" className="mt-2 inline-block text-xs font-semibold text-sign underline">
              Revizuiește KYC
            </Link>
          </Panel>
          <Panel>
            <p className="text-xs text-mute">Plăți înregistrate</p>
            <p className="mt-1 font-mono text-3xl font-bold tabular-nums">{data.payments.length}</p>
            <Link href="/admin/plati" className="mt-2 inline-block text-xs font-semibold text-sign underline">
              Vezi plățile
            </Link>
          </Panel>
          <Panel>
            <p className="text-xs text-mute">Atestate în coadă / reținute</p>
            <p className="mt-1 font-mono text-3xl font-bold tabular-nums">{queuedCerts}</p>
            <Link href="/admin/atestate" className="mt-2 inline-block text-xs font-semibold text-sign underline">
              Gestionează coada
            </Link>
          </Panel>
        </div>

        <Panel>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-cond text-2xl font-bold">Cereri de înscriere și mesaje</h2>
              <p className="text-xs text-mute">
                Trimiterile din formularele <code className="font-mono">/inscriere</code> și{" "}
                <code className="font-mono">/contact</code> ({data.contactMessages.length}).
              </p>
            </div>
          </div>
          {data.contactMessages.length === 0 ? (
            <p className="mt-4 text-sm text-mute">Nu există cereri înregistrate momentan.</p>
          ) : (
            <div className="mt-4 divide-y divide-line">
              {data.contactMessages.slice(0, 20).map((msg) => (
                <div key={msg.id} className="py-3 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-asphalt">
                      {msg.name} <span className="font-mono text-xs font-normal text-mute">({msg.email})</span>
                    </p>
                    <span className="font-mono text-xs text-mute">
                      {new Date(msg.created_at).toLocaleString("ro-RO")} · {msg.id}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-sign">{msg.topic}</p>
                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-mute">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </Panel>

        <AdminConfigForm
          initialLabel={data.config.certificate_label}
          initialAccredited={data.config.accredited}
          initialDelayHours={data.config.certificate_send_delay_hours}
        />
      </div>
    </AdminShell>
  );
}
