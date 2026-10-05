import { Sidebar } from "@/components/dashboard/Sidebar";
import { requireAdmin } from "@/lib/auth";

function LayoutDashboardIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 13h8V3H3v10zm10 8h8V11h-8v10zM3 21h8v-6H3v6zm10-10h8V3h-8v8z" />
    </svg>
  );
}

function UsersIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="3.5" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function FilmIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M7 5l10 7-10 7V5z" />
    </svg>
  );
}

function CheckBadgeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function SettingsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.86l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.2V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.86.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.2-.4H2.7a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0 .34-1.86l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.2V2.7a2 2 0 1 1 4 0v.09c.06.42.18.8.4 1.2.22.4.52.7 1 .6a1.7 1.7 0 0 0 1.86-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.42.06.8.18 1.2.4.4.22.7.52.6 1a1.7 1.7 0 0 0-.34 1.86l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4z" />
    </svg>
  );
}

export default async function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const { profile } = await requireAdmin();

  const navItems = [
    {
      href: "/admin",
      label: "Overview",
      icon: <LayoutDashboardIcon size={16} />
    },
    {
      href: "/admin/clippers",
      label: "Clippers",
      icon: <UsersIcon size={16} />
    },
    {
      href: "/admin/clips",
      label: "Clip Submissions",
      icon: <FilmIcon size={16} />
    },
    {
      href: "/admin/verifications",
      label: "Channel Verification",
      icon: <CheckBadgeIcon size={16} />
    },
    {
      href: "/admin/clips?status=verified",
      label: "Verified Clips",
      icon: <CheckBadgeIcon size={16} />
    },
    {
      href: "/admin/settings",
      label: "Settings",
      icon: <SettingsIcon size={16} />
    }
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
