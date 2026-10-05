"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Upload, Zap } from "lucide-react";

export function AuthSide() {
  return (
    <div
      className="hidden lg:flex relative overflow-hidden
                 bg-gradient-to-br from-primary-soft via-white to-accent-soft
                 border-l border-border items-center justify-center p-12"
    >
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full
                   bg-accent/20 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full
                   bg-primary/20 blur-3xl"
      />

      <div className="relative w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold tracking-tight">
            The clipping agency built for scale.
          </h2>

          <p className="mt-3 text-text-soft">
            Track every submission, get verified, and grow with AA Clipping.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {[
            {
              icon: Upload,
              t: "Submit clips in seconds",
            },
            {
              icon: BadgeCheck,
              t: "Real human verification",
            },
            {
              icon: Zap,
              t: "Real-time status updates",
            },
          ].map((row, i) => {
            const Icon = row.icon;

            return (
              <motion.div
                key={row.t}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.2 + i * 0.1,
                  duration: 0.5,
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl
                           bg-white/80 backdrop-blur border border-border
                           shadow-card"
              >
                <div
                  className="w-9 h-9 rounded-lg bg-primary-soft
                             flex items-center justify-center text-primary-dark"
                >
                  <Icon size={16} />
                </div>

                <span className="text-sm font-medium">{row.t}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
