"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import {
  Zap,
  ShieldCheck,
  LineChart,
  Users,
  Globe,
  Trophy
} from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Fast submissions",
    body: "Submit clips in seconds — just a title and a link."
  },
  {
    icon: ShieldCheck,
    title: "Transparent review",
    body: "See exactly when your clips get verified."
  },
  {
    icon: Users,
    title: "Growing network",
    body: "Join a team of clippers building reach together."
  },
  {
    icon: Trophy,
    title: "Build your track record",
    body: "Every verified clip counts toward your profile."
  },
  {
    icon: LineChart,
    title: "Track progress",
    body: "See pending, verified and rejected — all in one place."
  },
  {
    icon: Globe,
    title: "Work from anywhere",
    body: "All you need is a phone, an idea and consistency."
  }
];

export function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-white border-y border-border">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-medium text-primary-dark uppercase tracking-wider">
              Why Clippers Join
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
              Built for people who actually clip.
            </h2>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map(b => (
            <StaggerItem key={b.title}>
              <div
                className="h-full p-6 rounded-2xl border border-border bg-bg
                           transition-all duration-300
                           hover:bg-primary-soft/40 hover:-translate-y-0.5"
              >
                <b.icon size={22} className="text-primary-dark" />
                <h3 className="mt-5 font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-text-soft leading-relaxed">
                  {b.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
