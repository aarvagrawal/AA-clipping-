import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusBadge } from "@/components/ui/Badge";
import { Empty } from "@/components/dashboard/Empty";

function ArrowRightIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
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

function BadgeCheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function XCircleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-6 6" />
      <path d="M9 9l6 6" />
    </svg>
  );
}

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
    supabase
      .from("profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "clipper"),
    supabase.from("clips").select("*", { count: "exact", head: true }),
    supabase
      .from("clips")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending"),
    supabase
      .from("clips")
      .select("*", { count: "exact", head: true })
      .eq("status", "verified"),
    supabase
      .from("clips")
      .select("*", { count: "exact", head: true })
      .eq("status", "rejected")
  ]);

  const { data: recent } = await supabase
    .from("clips")
    .select(
      `
      id, title, platform, status, created_at,
      profiles:user_id ( full_name, username )
    `
    )
    .order("created_at", { ascending: false })
    .limit(6);

  const { data: activity } = await supabase
    .from("clips")
    .select(
      `
      id, title, status, verified_at, rejected_at,
      profiles:user_id ( full_name, username )
    `
    )
    .in("status", ["verified", "rejected"])
    .order("updated_at", { ascending: false })
    .limit(6);

  return (
    <div className="fade-up">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
        <span
          className="text-xs font-medium bg-primary-soft text-primary-dark
                     px-2.5 py-1 rounded-full"
        >
          ADMIN
        </span>
      </div>
      <p className="mt-1.5 text-text-soft">
        Overview of your clippers, submissions and verification queue.
      </p>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Clippers"
          value={totalClippers ?? 0}
          tone="primary"
          delay={0.02}
        />
        <StatCard
          label="Total Submissions"
          value={totalClips ?? 0}
          delay={0.06}
        />
        <StatCard
          label="Pending Verification"
          value={pendingClips ?? 0}
          tone="warning"
          delay={0.1}
        />
        <StatCard
          label="Verified Clips"
