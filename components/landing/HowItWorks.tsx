"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { UserPlus, Upload, BadgeCheck } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    num: "01",
    title: "Register",
    body: "Create your AA Clipping account in seconds. No approvals, no waiting."
  },
  {
    icon: Upload,
    num: "02",
    title: "Create & Submit",
    body: "Clip your videos, then submit the title and link for verification."
  },
  {
    icon: BadgeCheck,
    num: "03",
    title: "Get Verified",
    body: "Our team reviews your submission and confirms it as verified."
  }
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-medium text-primary-dark uppercase tracking-wider">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
              Three steps. That's it.
            </h2>
            <p className="mt-4 text-text-soft">
              From signup to verified clip — the whole workflow is built to feel
              effortless.
            </p>
          </div>
        </Reveal>

        <Stagger className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map(s => (
            <StaggerItem key={s.num}>
              <div
                className="group relative h-full bg-white border border-border
                           rounded-2xl p-7 shadow-card
                           transition-all duration-300
                           hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-12 h-12 rounded-xl bg-primary-soft
                               flex items-center justify-center
                               text-primary-dark"
                  >
                    <s.icon size={22} />
                  </div>
                  <span className="text-2xl font-bold text-border">
                    {s.num}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-text-soft leading-relaxed">
                  {s.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
