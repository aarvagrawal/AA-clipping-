import { Sidebar } from "@/components/dashboard/Sidebar";
import { requireAdmin } from "@/lib/auth";
import {
  LayoutDashboard,
  Users,
  Film,
  BadgeCheck,
  Settings,
  ShieldCheck
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  if (!admin) {
    return null;
  }

  const { profile } = admin;

  const navItems = [
    { href: "/admin", label: "Overview", icon: <LayoutDashboard size={16} /> },
    { href: "/admin/clippers", label: "Clippers", icon: <Users size={16} /> },
    { href: "/admin/clips", label: "Clip Submissions", icon: <Film size={16} /> },
    { href: "/admin/verifications", label: "Channel Verification", icon: <BadgeCheck size={16} /> },
    { href: "/admin/clips?status=verified", label: "Verified Clips", icon: <BadgeCheck size={16} /> },
    { href: "/admin/settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  return (
    <div className="min-h-screen md:flex bg-[#060708]">
      <Sidebar
        navItems={navItems}
        tagline="Admin Control Center"
        userName={profile.full_name || profile.username}
        roleLabel="Administrator"
      />

      <main className="workspace-shell workspace-grid flex-1 min-w-0 md:h-screen md:overflow-y-auto">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 md:py-10">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#7e8792]">
              <ShieldCheck size={14} className="text-[#ff1f35]" />
              AA Clipping / Admin
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#98a0aa]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff1f35] shadow-[0_0_12px_rgba(255,31,53,.8)]" />
              Live workspace
            </div>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
