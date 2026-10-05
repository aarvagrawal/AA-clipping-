import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/StatCard";
import { ClipRow } from "@/components/dashboard/ClipRow";
import { Empty } from "@/components/dashboard/Empty";

function PlusCircleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );
}

function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

function BadgeCheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function ClockIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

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
          <PlusCircleIcon size={16} /> Submit Clip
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
