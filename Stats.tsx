"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { siteConfig } from "@/lib/site-config";

export function Stats() {
  const items = [
    { label: "Active Clippers", value: siteConfig.stats.clippers },
    { label: "Campaigns", value: siteConfig.stats.campaigns },
    { label: "Network Growth", value: siteConfig.stats.network }
  ];

  return (
    <section id="stats" className="py-24">
      <div className="max-w-5xl mx-auto px-5">
        <Reveal>
          <div className="grid sm:grid-cols-3 gap-6">
            {items.map(s => (
              <div
                key={s.label}
                className="text-center p-8 rounded-2xl bg-white
                           border border-border shadow-card"
              >
                <div
                  className="text-4xl md:text-5xl font-bold tracking-tight
                             bg-gradient-to-br from-primary-dark to-accent
                             bg-clip-text text-transparent"
                >
                  <Counter value={String(s.value)} />
                </div>
                <div className="mt-2 text-sm text-text-soft">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
