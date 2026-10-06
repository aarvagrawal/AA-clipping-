"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LogOut, Zap } from "lucide-react";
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
    <nav className="space-y-1.5">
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
            className={`group relative flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm transition-all ${
              active
                ? "bg-[#ff1f35]/10 text-white font-medium border border-[#ff1f35]/20 shadow-[0_8px_30px_rgba(255,31,53,.10)]"
                : "text-[#8e96a1] hover:bg-white/[0.045] hover:text-white border border-transparent"
            }`}
          >
            <span className={active ? "text-[#ff394d]" : "text-[#68717d] group-hover:text-[#ff5262]"}>
              {item.icon}
            </span>
            {item.label}
            {active && (
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#ff1f35] shadow-[0_0_12px_rgba(255,31,53,.9)]" />
            )}
          </Link>
        );
      })}

      <button
        onClick={logout}
        className="mt-3 w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm text-[#8e96a1] hover:bg-[#ff1f35]/5 hover:text-[#ff5262] transition-colors border border-transparent"
      >
        <LogOut size={16} /> Logout
      </button>
    </nav>
  );

  const UserBlock = (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
      <div className="flex items-center gap-3">
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff1f35] to-[#7d0b18] flex items-center justify-center text-white text-sm font-bold shadow-[0_8px_22px_rgba(255,31,53,.20)]">
            {userName.charAt(0).toUpperCase()}
          </div>
          <span className="absolute -right-1 -bottom-1 h-3 w-3 rounded-full bg-[#21d07a] border-2 border-[#08090b]" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-medium text-white truncate">{userName}</div>
          <div className="text-xs text-[#737c87]">{roleLabel}</div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="md:hidden sticky top-0 z-40 bg-[#070809]/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="h-16 px-4 flex items-center justify-between">
          <Brand size="sm" />
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="h-10 w-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-white"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <aside className="hidden md:flex flex-col w-72 p-5 border-r border-white/[0.08] bg-[#08090b] h-screen sticky top-0 text-white">
        <div className="pb-5 border-b border-white/[0.07]">
          <Brand />
          {tagline && (
            <div className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#6f7782]">
              <Zap size={12} className="text-[#ff1f35]" />
              {tagline}
            </div>
          )}
        </div>

        <div className="mt-7 flex-1">{Nav}</div>
        {UserBlock}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="md:hidden fixed inset-y-0 left-0 w-80 bg-[#08090b] border-r border-white/[0.08] z-50 p-5 flex flex-col text-white"
            >
              <div className="flex items-center justify-between mb-7">
                <Brand size="sm" />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 rounded-lg border border-white/10 flex items-center justify-center text-[#9aa1ab]"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1">{Nav}</div>
              {UserBlock}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
