"use client";

import { motion } from "framer-motion";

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
    default: "text-text",
    primary: "text-primary-dark",
    warning: "text-warning",
    success: "text-success",
    danger: "text-danger"
  }[tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white border border-border rounded-2xl p-5 shadow-card
                 hover:shadow-lift transition-shadow"
    >
      <div className="text-xs uppercase tracking-wider text-text-soft">
        {label}
      </div>
      <div className={`mt-2 text-3xl font-bold tracking-tight ${tones}`}>
        {value}
      </div>
    </motion.div>
  );
}
