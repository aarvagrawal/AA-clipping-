import Link from "next/link";
import { PlusCircle, ArrowRight, BadgeCheck, Clock, Sparkles } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/StatCard";
import { ClipRow } from "@/components/dashboard/ClipRow";
import { Empty } from "@/components/dashboard/Empty";

export const dynamic = "force-dynamic";

const PLATFORM_LABEL: Record<string, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok"
};

export default async function ClipperDashboard() {
  const { profile } = await requireUser();
  const supabase = createClient();

  const [clipsResult, verificationsResult] = await Promise.all([
    supabase
      .from("clips")
      .select("id,title,url,platform,status,rejection_reason,created_at")
      .eq("user_id", profile.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("channel_verifications")
      .select("id,platform,status,created_at")
      .eq("user_id", profile.id)
      .in("status", ["verified", "pending"])
      .order("created_at", { ascending: false })
  ]);

  const clips = clipsResult.data ?? [];
  const verifications = verificationsResult.data ?? [];
  const seen = new Set<string>();
  const uniqueVerifications = verifications.filter(v => {
    if (seen.has(v.platform)) return false;
    seen.add(v.platform);
    return true;
  });

  const totals = {
    total: clips.length,
    verified: clips.filter(c => c.status === "verified").length,
    pending: clips.filter(c => c.status === "pending").length,
    rejected: clips.filter(c => c.status === "rejected").length
  };

  const recent = clips.slice(0, 5);
  const firstName = (profile.full_name || profile.username || "there").split(" ")[0];

  return (
    <div className="fade-up space-y-0">
      <section className="workspace-accent relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0b0d] p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,.35)]">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#ff1f35]/10 blur-3xl" />
        <div className="absolute right-8 bottom-0 hidden lg:block h-32 w-32 rounded-full border border-[#ff1f35]/20" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff1f35]/20 bg-[#ff1f35]/[0.06] px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#ff5262]">
            <Sparkles size={12} /> Clipper Control Room
          </div>
          <h1 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight text-white">
            Welcome back, {firstName}.
          </h1>
          <p className="mt-2 max-w-xl text-sm md:text-base leading-relaxed text-[#98a0aa]">
            Your submissions, channel verification and performance status — all in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/clips/new"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff1f35] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,31,53,.25)] transition hover:-translate-y-0.5 hover:bg-[#ff3044]"
            >
              <PlusCircle size={16} /> Submit a clip
            </Link>
            <Link
              href="/dashboard/verify-channel"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/[0.06]"
            >
              <BadgeCheck size={16} /> Verify channel
            </Link>
          </div>
        </div>
      </section>

      {profile.status === "suspended" && (
        <div className="mt-6 p-4 rounded-2xl bg-warning/5 border border-warning/25 text-sm text-warning">
          Your account is currently suspended. You can still view your clips, but you cannot submit new ones. Please contact an administrator.
        </div>
      )}

      {uniqueVerifications.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {uniqueVerifications.map(v => (
            <Link
              key={v.id}
              href="/dashboard/verify-channel"
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                v.status === "verified"
                  ? "bg-success/10 text-success border-success/25 hover:bg-success/15"
                  : "bg-warning/10 text-warning border-warning/25 hover:bg-warning/15"
              }`}
            >
              {v.status === "verified" ? <BadgeCheck size={13} /> : <Clock size={13} />}
              {v.status === "verified" ? `✓ ${PLATFORM_LABEL[v.platform] ?? v.platform} Channel Verified` : `${PLATFORM_LABEL[v.platform] ?? v.platform} pending`}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Clips" value={totals.total} tone="primary" delay={0.02} />
        <StatCard label="Verified" value={totals.verified} tone="success" delay={0.06} />
        <StatCard label="Pending" value={totals.pending} tone="warning" delay={0.1} />
        <StatCard label="Rejected" value={totals.rejected} tone="danger" delay={0.14} />
      </div>

      <div className="mt-10 flex items-end justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#ff5262]">Your work</div>
          <h2 className="mt-1 text-xl font-semibold text-white">Recent submissions</h2>
        </div>
        {clips.length > 0 && (
          <Link href="/dashboard/clips" className="text-sm text-primary-dark font-medium inline-flex items-center gap-1 hover:text-white transition-colors">
            View all <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {recent.length === 0 ? (
          <Empty
            title="No clips submitted yet."
            body="Your first submission is one link away."
            action={{ label: "Submit Your First Clip", href: "/dashboard/clips/new" }}
          />
        ) : (
          recent.map(c => <ClipRow key={c.id} clip={c} />)
        )}
      </div>
    </div>
  );
}
