import Link from "next/link";
import { ArrowRight, Clock, BadgeCheck, XCircle, ShieldCheck, Users, Film } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { Empty } from "@/components/dashboard/Empty";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await requireAdmin();
  const supabase = createClient();

  const [
    { count: totalClippers },
    { count: totalClips },
    { count: pendingClips },
    { count: verifiedClips },
    { count: rejectedClips }
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }).eq("role", "clipper"),
    supabase.from("clips").select("*", { count: "exact", head: true }),
    supabase.from("clips").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("clips").select("*", { count: "exact", head: true }).eq("status", "verified"),
    supabase.from("clips").select("*", { count: "exact", head: true }).eq("status", "rejected")
  ]);

  const { data: recent } = await supabase
    .from("clips")
    .select(`id, title, platform, status, created_at, profiles:user_id ( full_name, username )`)
    .order("created_at", { ascending: false })
    .limit(6);

  const { data: activity } = await supabase
    .from("clips")
    .select(`id, title, status, verified_at, rejected_at, profiles:user_id ( full_name, username )`)
    .in("status", ["verified", "rejected"])
    .order("updated_at", { ascending: false })
    .limit(6);

  return (
    <div className="fade-up">
      <section className="workspace-accent relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0b0d] p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,.35)]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#ff1f35]/10 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff1f35]/20 bg-[#ff1f35]/[0.06] px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#ff5262]">
              <ShieldCheck size={12} /> Admin Control Center
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#69717c]">AA Clipping</span>
          </div>
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Command center</h1>
              <p className="mt-2 max-w-2xl text-sm md:text-base leading-relaxed text-[#98a0aa]">
                Manage clippers, review submissions and keep the verification queue moving.
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/admin/clippers" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white hover:bg-white/[0.06] transition-colors">
                <Users size={15} /> Clippers
              </Link>
              <Link href="/admin/clips" className="inline-flex items-center gap-2 rounded-xl bg-[#ff1f35] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,31,53,.22)] hover:bg-[#ff3044] transition-colors">
                <Film size={15} /> Review clips
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Clippers" value={totalClippers ?? 0} tone="primary" delay={0.02} />
        <StatCard label="Total Submissions" value={totalClips ?? 0} delay={0.06} />
        <StatCard label="Pending Review" value={pendingClips ?? 0} tone="warning" delay={0.1} />
        <StatCard label="Verified Clips" value={verifiedClips ?? 0} tone="success" delay={0.14} />
      </div>

      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Rejected Clips" value={rejectedClips ?? 0} tone="danger" delay={0.18} />
      </div>

      {(pendingClips ?? 0) > 0 && (
        <Link href="/admin/clips?status=pending" className="mt-6 flex items-center justify-between gap-4 p-5 rounded-2xl bg-warning/5 border border-warning/25 hover:bg-warning/10 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning/15 flex items-center justify-center text-warning"><Clock size={18} /></div>
            <div>
              <div className="font-semibold text-white">{pendingClips} clip{pendingClips === 1 ? "" : "s"} awaiting review</div>
              <div className="text-sm text-text-soft">Verify or reject submissions from your clippers.</div>
            </div>
          </div>
          <ArrowRight className="text-warning shrink-0" size={18} />
        </Link>
      )}

      <div className="mt-10 grid lg:grid-cols-2 gap-6">
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#ff5262]">Queue</div>
              <h2 className="mt-1 text-xl font-semibold text-white">Recent submissions</h2>
            </div>
            <Link href="/admin/clips" className="text-sm text-primary-dark font-medium inline-flex items-center gap-1 hover:text-white transition-colors">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="mt-4 space-y-3">
            {!recent || recent.length === 0 ? (
              <Empty title="No submissions yet." body="Once clippers submit clips, they'll show up here." />
            ) : (
              recent.map((c: any) => (
                <Link key={c.id} href={`/admin/clips/${c.id}`} className="block bg-white border border-border rounded-2xl p-4 hover:border-[#ff1f35]/25 hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-medium text-white truncate">{c.title}</div>
                      <div className="mt-1 text-xs text-text-soft">by {c.profiles?.full_name || c.profiles?.username || "unknown"} · {new Date(c.created_at).toLocaleDateString()}</div>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>

        <section>
          <div className="text-[10px] uppercase tracking-[0.2em] text-[#ff5262]">Audit trail</div>
          <h2 className="mt-1 text-xl font-semibold text-white">Recent activity</h2>
          <div className="mt-4 space-y-3">
            {!activity || activity.length === 0 ? (
              <Empty title="No activity yet." body="Verified and rejected clips will appear here." />
            ) : (
              activity.map((a: any) => {
                const name = a.profiles?.full_name || a.profiles?.username || "A clipper";
                const when = a.status === "verified" ? new Date(a.verified_at).toLocaleDateString() : new Date(a.rejected_at).toLocaleDateString();
                const Icon = a.status === "verified" ? BadgeCheck : XCircle;
                const tone = a.status === "verified" ? "text-success" : "text-danger";
                return (
                  <div key={a.id} className="flex items-start gap-3 p-4 bg-white border border-border rounded-2xl">
                    <div className={`w-9 h-9 rounded-lg bg-bg flex items-center justify-center ${tone}`}><Icon size={16} /></div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm text-white"><span className="font-medium">{name}</span>{"'s clip was "}<span className={`font-medium ${tone}`}>{a.status}</span></div>
                      <div className="mt-0.5 text-xs text-text-soft truncate">{a.title} · {when}</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
