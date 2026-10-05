"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brand } from "@/components/Brand";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur border-b border-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Brand />
        <nav className="hidden md:flex items-center gap-7 text-sm text-text-soft">
          <a href="#how" className="hover:text-text transition-colors">
            How It Works
          </a>
          <a href="#benefits" className="hover:text-text transition-colors">
            Benefits
          </a>
          <a href="#stats" className="hover:text-text transition-colors">
            Network
          </a>
          <Link href="/login" className="hover:text-text transition-colors">
            Sign In
          </Link>
          <Link
            href="/register"
            className="bg-accent hover:brightness-95 text-text px-4 py-2
                       rounded-xl font-medium transition-all
                       shadow-[0_4px_14px_rgba(255,201,60,0.35)]"
          >
            Join as Clipper
          </Link>
        </nav>
        <Link
          href="/register"
          className="md:hidden bg-accent text-text px-3.5 py-2 rounded-xl
                     text-sm font-medium"
        >
          Join
        </Link>
      </div>
    </motion.header>
  );
}
