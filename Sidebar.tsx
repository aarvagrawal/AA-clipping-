"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/Brand";
import { useToast } from "@/lib/toast";

function MenuIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M3 12h18" />
      <path d="M3 18h18" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

function LogOutIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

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
        <LogOutIcon size={16} /> Logout
      </button>
    </nav>
  );

  return (
    <>
      <div
        className="md:hidden sticky top-0 z-40 bg-white/90 backdrop-blur
                   border-b border-border"
      >
        <div className="h-14 px-4 flex items-center justify-between">
          <Brand size="sm" />
          <button onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon size={22} />
          </button>
        </div>
      </div>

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
