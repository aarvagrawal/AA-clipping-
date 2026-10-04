"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/Brand";
import { useToast } from "@/lib/toast";

type NavItem = { href: string; label: string; icon: React.ReactNode };

export function Sidebar({
  navItems,
  tagline,
  userName,
  roleLabel
}: {
  navItems: NavItem[];
  tagline?: string;
  userName: string;
  roleLabel: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const supabase = createClient();
  const [open, setOpen] = useState(false);

  async function logout() {
    await supabase.auth.signOut();
    toast.push("info", "Signed out.");
    router.push("/login");
    router.refresh();
  }

  const Nav = (
    <nav className="space-y-1">
      {navItems.map(item => {
        const active =
          pathname === item.href ||
          (item.href !== "/dashboard" &&
            item.href !== "/admin" &&
            pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm
              transition-colors ${
                active
                  ? "bg-primary-soft text-primary-dark font-medium"
                  : "text-text-soft hover:bg-bg hover:text-text"
              }`}
          >
            {item.icon}
            {item.label}
          </Link>
        );
      })}

      <button
        onClick={logout}
        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl
                   text-sm text-text-soft hover:bg-danger/5 hover:text-danger
                   transition-colors"
      >
        <LogOut size={16} /> Logout
      </button>
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div
        className="md:hidden sticky top-0 z-40 bg-white/90 backdrop-blur
                   border-b border-border"
      >
        <div className="h-14 px-4 flex items-center justify-between">
          <Brand size="sm" />
          <button onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex flex-col w-64 p-5 border-r border-border
                   bg-white h-screen sticky top-0"
      >
        <Brand />
        {tagline && (
          <div className="mt-1 text-xs text-text-soft">{tagline}</div>
        )}

        <div className="mt-8 flex-1">{Nav}</div>

        <div className="mt-6 pt-5 border-t border-border">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full bg-gradient-to-br
                         from-primary to-accent flex items-center justify-center
                         text-white text-sm font-semibold"
            >
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium truncate">{userName}</div>
              <div className="text-xs text-text-soft">{roleLabel}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-text/40 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="md:hidden fixed inset-y-0 left-0 w-72 bg-white
                         border-r border-border z-50 p-5 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <Brand size="sm" />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1">{Nav}</div>
              <div
                className="mt-6 pt-5 border-t border-border
                           flex items-center gap-3"
              >
                <div
                  className="w-9 h-9 rounded-full bg-gradient-to-br
                             from-primary to-accent flex items-center
                             justify-center text-white text-sm font-semibold"
                >
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{userName}</div>
                  <div className="text-xs text-text-soft">{roleLabel}</div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
