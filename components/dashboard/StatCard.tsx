"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function StatCard({
  label,
  value,
  tone = "default",
  delay = 0
}: {
  label: string;
  value: number | string;
  tone?: "default" | "warning" | "success" | "danger" | "primary";
  delay?: number;
}) {
  const tones = {
    default: { text: "text-white", glow: "rgba(255,255,255,.08)" },
    primary: { text: "text-[#ff5262]", glow: "rgba(255,31,53,.18)" },
    warning: { text: "text-[#ffbf47]", glow: "rgba(255,191,71,.14)" },
    success: { text: "text-[#35d98b]", glow: "rgba(53,217,139,.14)" },
    danger: { text: "text-[#ff5d6d]", glow: "rgba(255,31,53,.14)" }
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden bg-white border border-border rounded-2xl p-5 shadow-card transition-shadow"
    >
      <div
        className="absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl opacity-70 transition-opacity group-hover:opacity-100"
        style={{ background: tones.glow }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-text-soft">
            {label}
          </div>
          <div className={`mt-2 text-3xl font-bold tracking-tight ${tones.text}`}>
            {value}
          </div>
        </div>
        <div className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-[#69717c] group-hover:text-[#ff5262] transition-colors">
          <ArrowUpRight size={15} />
        </div>
      </div>
      <div className="relative mt-4 h-px bg-gradient-to-r from-[#ff1f35]/40 via-white/10 to-transparent" />
    </motion.div>
  );
}
