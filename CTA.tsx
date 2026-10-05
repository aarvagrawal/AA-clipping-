"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

function ArrowRightIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

export function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-3xl
                       bg-gradient-to-br from-primary-soft via-white
                       to-accent-soft border border-border p-10 md:p-16
                       text-center"
          >
            <motion.div
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full
                         bg-accent/20 blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
              transition={{
                duration: 16,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full
                         bg-primary/20 blur-3xl"
            />

            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Ready to start clipping?
              </h2>
              <p className="mt-4 text-text-soft max-w-xl mx-auto">
                Create your account, submit your first clip, and get it
                verified by our team.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2
                             bg-accent hover:brightness-95 text-text
                             font-medium px-6 py-3.5 rounded-xl
                             shadow-[0_6px_20px_rgba(255,201,60,0.45)]
                             transition-all hover:-translate-y-0.5"
                >
                  JOIN AS A CLIPPER <ArrowRightIcon size={18} />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center gap-2
                             bg-white border border-border hover:bg-primary-soft
                             text-text font-medium px-6 py-3.5 rounded-xl
                             transition-all hover:-translate-y-0.5"
                >
                  SIGN IN
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
