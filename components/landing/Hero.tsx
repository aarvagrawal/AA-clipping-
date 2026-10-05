"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b
                   from-primary-soft/60 via-bg to-bg"
      />

      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] -z-10
                   rounded-full bg-accent/10 blur-3xl"
      />

      <div
        className="absolute -bottom-40 -left-40 w-[600px] h-[600px] -z-10
                   rounded-full bg-primary/10 blur-3xl"
      />

      <div
        className="max-w-6xl mx-auto px-5 pt-20 pb-24 md:pt-28 md:pb-32
                   grid md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-medium
                       text-primary-dark bg-primary-soft border border-primary/20
                       px-3 py-1.5 rounded-full"
          >
            <Zap size={14} /> Clipping Agency Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold
                       tracking-tight leading-[1.05] text-text"
          >
            AA CLIPPING

            <span
              className="block mt-2 bg-gradient-to-r from-primary-dark
                         to-accent bg-clip-text text-transparent"
            >
              Where Content Becomes Reach.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 text-lg text-text-soft max-w-lg"
          >
            Join a growing network of clippers creating short-form content for
            creators, brands and campaigns.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2
                         bg-accent hover:brightness-95 text-text font-medium
                         px-6 py-3.5 rounded-xl
                         shadow-[0_6px_20px_rgba(255,201,60,0.45)]
                         transition-all hover:-translate-y-0.5"
            >
              JOIN AS A CLIPPER <ArrowRight size={18} />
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
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative aspect-square max-w-md mx-auto w-full"
    >
      <div
        className="absolute inset-0 rounded-3xl bg-white border border-border
                   shadow-lift overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary-soft
                     via-white to-accent-soft"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-20 h-20 rounded-2xl bg-white shadow-glow
                       flex items-center justify-center"
          >
            <Play
              size={28}
              className="text-primary-dark ml-1"
              fill="currentColor"
            />
          </motion.div>
        </div>

        <FloatingChip
          className="top-6 left-6"
          delay={0}
          dot="bg-success"
          label="Verified"
        />

        <FloatingChip
          className="top-1/4 right-6"
          delay={0.3}
          dot="bg-warning"
          label="Pending"
        />

        <FloatingChip
          className="bottom-24 left-10"
          delay={0.6}
          dot="bg-primary"
          label="+128 clips"
        />

        <FloatingChip
          className="bottom-8 right-10"
          delay={0.9}
          dot="bg-accent"
          label="Growing"
        />
      </div>
    </motion.div>
  );
}

function FloatingChip({
  className,
  delay,
  dot,
  label,
}: {
  className: string;
  delay: number;
  dot: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.5, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`absolute ${className} inline-flex items-center gap-2
                  bg-white border border-border rounded-full
                  px-3 py-1.5 text-xs font-medium text-text shadow-card`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </motion.div>
  );
}
