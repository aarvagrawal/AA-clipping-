import { Card } from "@/components/ui/Card";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await requireAdmin();
  const profile = admin.profile;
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
              <CheckCircle2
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
        <p className="mt-4 text-xs text-text-soft">
          Manage data directly in your Supabase dashboard if needed.
        </p>
      </Card>
    </div>
  );
}
