"use client";

import { motion } from "framer-motion";

function FileUpIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="11" x2="12" y2="17" />
      <polyline points="9 14 12 11 15 14" />
    </svg>
  );
}

function BadgeCheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function ZapIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="13 2 4 13 11 13 9 22 20 11 13 11 13 2" />
    </svg>
  );
}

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
              icon: FileUpIcon,
              t: "Submit clips in seconds",
            },
            {
              icon: BadgeCheckIcon,
              t: "Real human verification",
            },
            {
              icon: ZapIcon,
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
