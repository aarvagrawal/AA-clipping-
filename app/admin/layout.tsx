import { Sidebar } from "@/components/dashboard/Sidebar";
import { requireAdmin } from "@/lib/auth";
import {
  LayoutDashboard,
  Users,
  Film,
  BadgeCheck,
  Settings,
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
    {
      href: "/admin",
      label: "Overview",
      icon: <LayoutDashboard size={16} />,
    },
    {
      href: "/admin/clippers",
      label: "Clippers",
      icon: <Users size={16} />,
    },
    {
      href: "/admin/clips",
      label: "Clip Submissions",
      icon: <Film size={16} />,
    },
    {
      href: "/admin/verifications",
      label: "Channel Verification",
      icon: <BadgeCheck size={16} />,
    },
    {
      href: "/admin/clips?status=verified",
      label: "Verified Clips",
      icon: <BadgeCheck size={16} />,
    },
    {
      href: "/admin/settings",
      label: "Settings",
      icon: <Settings size={16} />,
    },
  ];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar
        navItems={navItems}
        tagline="Admin Panel"
        userName={profile.full_name || profile.username}
        roleLabel="Administrator"
      />

      <main className="flex-1 min-w-0 md:h-screen md:overflow-y-auto">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 md:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
