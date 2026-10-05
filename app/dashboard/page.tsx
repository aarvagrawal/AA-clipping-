import Link from "next/link";
import { PlusCircle, ArrowRight, BadgeCheck, Clock } from "lucide-react";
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

  const all = clips;
  // Show the latest request for each platform.
  const seen = new Set<string>();
  const uniqueVerifications = verifications.filter(v => {
    if (seen.has(v.platform)) return false;
    seen.add(v.platform);
    return true;
  });
  const totals = {
    total: all.length,
    verified: all.filter(c => c.status === "verified").length,
    pending: all.filter(c => c.status === "pending").length,
    rejected: all.filter(c => c.status === "rejected").length
  };
  const recent = all.slice(0, 5);

  const firstName = (profile.full_name || profile.username || "there").split(
    " "
  )[0];

  return (
    <div className="fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1.5 text-text-soft">
            Track your submitted clips and verification status.
          </p>
        </div>
        <Link
          href="/dashboard/clips/new"
          className="inline-flex items-center gap-2 bg-accent
                     hover:brightness-95 text-text font-medium px-4 py-2.5
                     rounded-xl shadow-[0_4px_14px_rgba(255,201,60,0.35)]
                     transition-all hover:-translate-y-0.5
                     self-start sm:self-auto"
        >
          <PlusCircle size={16} /> Submit Clip
        </Link>
      </div>

      {profile.status === "suspended" && (
        <div
          className="mt-6 p-4 rounded-2xl bg-warning/5
                     border border-warning/25 text-sm text-warning"
        >
          Your account is currently suspended. You can still view your clips,
          but you cannot submit new ones. Please contact an administrator.
        </div>
      )}

      {uniqueVerifications.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {uniqueVerifications.map(v => (
            <Link
              key={v.id}
              href="/dashboard/verify-channel"
              className={`inline-flex items-center gap-1.5 text-xs font-medium
                px-3 py-1.5 rounded-full border transition-colors ${
                  v.status === "verified"
                    ? "bg-success/10 text-success border-success/25 hover:bg-success/15"
                    : "bg-warning/10 text-warning border-warning/25 hover:bg-warning/15"
                }`}
            >
              {v.status === "verified" ? (
                <>
                  <BadgeCheck size={13} />✓ {PLATFORM_LABEL[v.platform] ?? v.platform} Channel Verified
                </>
              ) : (
                <>
                  <Clock size={13} />
                  {PLATFORM_LABEL[v.platform] ?? v.platform} pending
                </>
              )}
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Clips"
          value={totals.total}
          tone="primary"
          delay={0.02}
        />
        <StatCard
          label="Verified"
          value={totals.verified}
          tone="success"
          delay={0.06}
        />
        <StatCard
          label="Pending"
          value={totals.pending}
          tone="warning"
          delay={0.1}
        />
        <StatCard
          label="Rejected"
          value={totals.rejected}
          tone="danger"
          delay={0.14}
        />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent Submissions</h2>
        {all.length > 0 && (
          <Link
            href="/dashboard/clips"
            className="text-sm text-primary-dark font-medium hover:underline
                       inline-flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {recent.length === 0 ? (
          <Empty
            title="No clips submitted yet."
            body="Your first submission is one link away."
            action={{
              label: "Submit Your First Clip",
              href: "/dashboard/clips/new"
            }}
          />
        ) : (
          recent.map(c => <ClipRow key={c.id} clip={c} />)
        )}
      </div>
    </div>
  );
}
