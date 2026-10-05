import { Sidebar } from "@/components/dashboard/Sidebar";
import { requireUser } from "@/lib/auth";
import {
  LayoutDashboard,
  Film,
  PlusCircle,
  User,
  BadgeCheck
} from "lucide-react";

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireUser();

  const navItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={16} />
    },
    { href: "/dashboard/clips", label: "My Clips", icon: <Film size={16} /> },
    {
      href: "/dashboard/clips/new",
      label: "Submit Clip",
      icon: <PlusCircle size={16} />
    },
    {
      href: "/dashboard/verify-channel",
      label: "Verify Channel",
      icon: <BadgeCheck size={16} />
    },
    { href: "/dashboard/profile", label: "Profile", icon: <User size={16} /> }
  ];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar
        navItems={navItems}
        tagline="Clipper Workspace"
        userName={profile.full_name || profile.username}
        roleLabel="Clipper"
      />
      <main className="flex-1 min-w-0 md:h-screen md:overflow-y-auto">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 md:py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
