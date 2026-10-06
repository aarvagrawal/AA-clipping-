"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Sparkles, Upload } from "lucide-react";

export function AuthSide() {
  return (
    <div className="relative hidden min-h-screen overflow-hidden border-l border-white/10 bg-[#070707] lg:flex lg:items-center lg:justify-center lg:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_35%,rgba(255,16,32,.22),transparent_35%)]" />
      <motion.div
        animate={{ scale: [.88, 1.08, .92], opacity: [.25, .55, .28] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4%] top-[18%] h-[34vw] w-[34vw] max-h-[520px] max-w-[520px] rounded-full bg-[#ff1020]/15 blur-3xl"
      />
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
        className="absolute right-[12%] top-[27%] h-72 w-72 rounded-full border border-[#ff1020]/20"
      />

      <div className="relative w-full max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[.3em] text-[#ff1020]">AA CLIPPING / CREATOR NETWORK</p>
        <h2 className="mt-5 text-5xl font-black uppercase leading-[.92] tracking-[-.06em] text-white xl:text-6xl">
          Built to <span className="text-[#ff1020]">scale.</span>
        </h2>
        <p className="mt-6 max-w-lg text-base leading-8 text-white/45">
          Submit clips, track performance and build with a network designed for short-form growth.
        </p>

        <div className="mt-10 space-y-3">
          {[
            { icon: Upload, t: "Submit clips in seconds" },
            { icon: BadgeCheck, t: "Human verification & status" },
            { icon: Sparkles, t: "Real-time creator workflow" }
          ].map((row, i) => (
            <motion.div
              key={row.t}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: .15 + i * .1, duration: .5 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-4 backdrop-blur"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ff1020]/10 text-[#ff1020]">
                <row.icon size={18} />
              </div>
              <span className="text-sm font-semibold text-white/80">{row.t}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-3 border-y border-white/10 py-5">
          <Metric value="50M+" label="Views" />
          <Metric value="300+" label="Clippers" />
          <Metric value="5+" label="Countries" />
        </div>
      </div>
    </div>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-r border-white/10 px-4 first:pl-0 last:border-0">
      <div className="text-xl font-black text-[#ff1020]">{value}</div>
      <div className="mt-1 text-[9px] uppercase tracking-[.18em] text-white/30">{label}</div>
    </div>
  );
}
