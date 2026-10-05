import { Sidebar } from "@/components/dashboard/Sidebar";
import { requireAdmin } from "@/lib/auth";

function LayoutDashboardIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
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
      <rect x="2" y="7" width="20" height="11" rx="2" ry="2" />
      <path d="M7 22h10" />
      <path d="M5 2h14" />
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

function SettingsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v6m4.22-2.22l-4.24 4.24m6 4.24l-4.24-4.24m4.24 4.24v6m-4.22-2.22l4.24-4.24m-6 4.24l4.24 4.24m-4.24 4.24h-6m2.22-4.22l4.24 4.24m-4.24-4.24h-6m2.22 4.22l-4.24-4.24" />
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
      icon: <BadgeCheckIcon size={16} />
    },
    {
      href: "/admin/clips?status=verified",
      label: "Verified Clips",
      icon: <BadgeCheckIcon size={16} />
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
