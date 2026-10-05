"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";

function BoltIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2L4 13h7l-1 9 9-11h-7l1-9z" />
    </svg>
  );
}

function ShieldIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 9-7 10-3.5-1-7-4.75-7-10V6l7-4z" />
    </svg>
  );
}

function ChartIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 18h18" />
      <path d="M7 14l4-4 3 3 7-8" />
      <path d="M18 5h3v3" />
    </svg>
  );
}

function UsersIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="3.5" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function GlobeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18" />
      <path d="M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function TrophyIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 21h8" />
      <path d="M10 21v-5h4v5" />
      <path d="M6 3h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V3z" />
      <path d="M6 7H3a2 2 0 0 0 2 2M18 7h3a2 2 0 0 1-2 2" />
    </svg>
  );
}

const benefits = [
  {
    icon: BoltIcon,
    title: "Fast submissions",
    body: "Submit clips in seconds — just a title and a link."
  },
  {
    icon: ShieldIcon,
    title: "Transparent review",
    body: "See exactly when your clips get verified."
  },
  {
    icon: UsersIcon,
    title: "Growing network",
    body: "Join a team of clippers building reach together."
  },
  {
    icon: TrophyIcon,
    title: "Build your track record",
    body: "Every verified clip counts toward your profile."
  },
  {
    icon: ChartIcon,
    title: "Track progress",
    body: "See pending, verified and rejected — all in one place."
  },
  {
    icon: GlobeIcon,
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
