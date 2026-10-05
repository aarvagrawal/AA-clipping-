import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

function CheckCircleIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { profile } = await requireAdmin();
  const supabase = createClient();

  const { count: clipperCount } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "clipper");

  const { count: clipCount } = await supabase
    .from("clips")
    .select("*", { count: "exact", head: true });

  const checks = [
    {
      label: "Supabase URL configured",
      ok: !!process.env.NEXT_PUBLIC_SUPABASE_URL
    },
    {
      label: "Supabase anon key configured",
      ok: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    },
    {
      label: "Site URL configured",
      ok: !!process.env.NEXT_PUBLIC_SITE_URL
    }
  ];

  return (
    <div className="fade-up max-w-3xl">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Settings
      </h1>
      <p className="mt-1.5 text-text-soft">
        Read-only diagnostics for your AA Clipping installation.
      </p>

      <Card className="mt-8 p-6">
        <h2
          className="text-xs uppercase tracking-wider text-text-soft
                     font-medium"
        >
          Signed in as
        </h2>
        <div className="mt-3">
          <div className="font-medium">
            {profile.full_name || profile.username}
          </div>
          <div className="text-sm text-text-soft">
            {profile.email} · Administrator
          </div>
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <h2
          className="text-xs uppercase tracking-wider text-text-soft
                     font-medium"
        >
          Environment
        </h2>
        <ul className="mt-4 space-y-3">
          {checks.map(c => (
            <li key={c.label} className="flex items-center gap-3 text-sm">
              <CheckCircleIcon
                size={18}
                className={c.ok ? "text-success" : "text-danger"}
              />
              <span className={c.ok ? "" : "text-danger"}>{c.label}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mt-6 p-6">
        <h2
          className="text-xs uppercase tracking-wider text-text-soft
                     font-medium"
        >
          Database
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-text-soft">Registered clippers</div>
            <div className="text-2xl font-bold">{clipperCount ?? 0}</div>
          </div>
          <div>
            <div className="text-xs text-text-soft">
              Total clip submissions
            </div>
            <div className="text-2xl font-bold">{clipCount ?? 0}</div>
          </div>
        </div>
