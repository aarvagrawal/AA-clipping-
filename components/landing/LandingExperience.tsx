"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Camera,
  CheckCircle2,
  Eye,
  Instagram,
  Mail,
  Menu,
  Play,
  Sparkles,
  Users,
  Video,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { useState } from "react";

const RED = "#ff1020";

const services = [
  { icon: Video, title: "Short Form Videos", body: "Reels, TikToks and YouTube Shorts built to stop the scroll." },
  { icon: Youtube, title: "YouTube Editing", body: "Long-form edits, highlights, thumbnails and creator content." },
  { icon: Instagram, title: "Social Media Content", body: "Fast, polished content designed around each platform." },
  { icon: Sparkles, title: "Brand & Business", body: "Professional edits for brands, products and services." },
  { icon: Zap, title: "Podcast Editing", body: "Clean cuts, captions, hooks and short-form repurposing." },
];

const work = [
  { number: "01", title: "Short Form", body: "High-retention vertical edits", tag: "REELS / SHORTS" },
  { number: "02", title: "Brand Content", body: "Clean edits for modern brands", tag: "BRAND" },
  { number: "03", title: "Creator Content", body: "Fast clips made for growth", tag: "CREATORS" },
  { number: "04", title: "Social Campaigns", body: "Content systems that scale", tag: "SOCIAL" },
];

export function LandingExperience() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-white selection:bg-[#ff1020] selection:text-white">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_58%_20%,rgba(255,16,32,0.16),transparent_28%),radial-gradient(circle_at_10%_60%,rgba(120,0,10,0.14),transparent_28%)]" />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="#top" className="group flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="text-2xl font-black tracking-[-0.08em] text-[#ff1020]">AA</span>
            <span className="text-lg font-semibold tracking-[0.12em] text-white">CLIPPING</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a href="#top" className="transition hover:text-white">Home</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:border-[#ff1020]/60 hover:text-white">
              Sign In
            </Link>
            <Link href="/register" className="group inline-flex items-center gap-2 rounded-full bg-[#ff1020] px-5 py-2.5 text-sm font-semibold shadow-[0_0_30px_rgba(255,16,32,0.3)] transition hover:scale-[1.02] hover:bg-[#ff2635]">
              Get Started <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((v) => !v)} className="rounded-full border border-white/10 p-2 text-white md:hidden">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="border-t border-white/10 bg-black/95 px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4 text-sm text-white/75">
              {[["Home", "#top"], ["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
              <Link href="/login" onClick={() => setMenuOpen(false)} className="mt-2 rounded-xl border border-white/15 px-4 py-3 text-center">Login as Clipper</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#ff1020] px-4 py-3 text-center font-semibold">Join as Clipper</Link>
            </div>
          </motion.div>
        )}
      </header>

      <main id="top" className="relative z-10">
        <section className="relative min-h-screen border-b border-white/10 pt-20">
          <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-[1500px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.05fr_1.25fr_0.62fr] lg:px-12 lg:py-16">
            <div className="order-2 lg:order-1">
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#ff1020]">
                <span className="h-px w-8 bg-[#ff1020]" /> Video Editing & Short Form Agency
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="max-w-3xl text-5xl font-black leading-[0.92] tracking-[-0.06em] sm:text-6xl lg:text-7xl xl:text-[88px]">
                <span className="text-[#ff1020]">AA</span> CLIPPING
              </motion.h1>
              <motion.h2 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.16 }} className="mt-6 max-w-xl text-2xl font-semibold uppercase leading-tight tracking-[0.12em] text-white/90 sm:text-3xl">
                Turning moments into <span className="text-[#ff1020]">viral</span> stories.
              </motion.h2>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.24 }} className="mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                We are a modern video editing agency helping creators, brands and businesses create scroll-stopping short-form content.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.32 }} className="mt-8 flex flex-wrap gap-3">
                <Link href="/register" className="group inline-flex items-center gap-3 rounded-full bg-[#ff1020] px-6 py-3.5 text-sm font-semibold shadow-[0_0_35px_rgba(255,16,32,0.3)] transition hover:scale-[1.02]">
                  Get Started <ArrowRight size={17} className="transition group-hover:translate-x-0.5" />
                </Link>
                <a href="#work" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white">
                  Explore Work <Play size={15} fill="currentColor" />
                </a>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.8 }} className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5">
                <Metric icon={Eye} value="50M+" label="Views Generated" />
                <Metric icon={Users} value="300+" label="Clippers" />
                <Metric icon={Zap} value="Tier 1" label="Countries' Views" />
              </motion.div>
            </div>

            <CameraVisual />

            <LoginPanel />
          </div>

          <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] uppercase tracking-[0.35em] text-white/35 lg:flex">
            <ArrowDown size={13} className="animate-bounce" /> Scroll to explore
          </div>
        </section>

        <section id="services" className="border-b border-white/10 bg-[#070707] py-24">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <SectionIntro eyebrow="Our Services" title="What We Do" body="From short-form content to full video editing, we handle it all so you can focus on what you do best." />
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="group rounded-2xl border border-white/10 bg-[#0b0b0b] p-6 transition hover:-translate-y-1 hover:border-[#ff1020]/50 hover:bg-[#0d0d0d]">
                    <div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff1020]/30 bg-[#ff1020]/10 text-[#ff1020] transition group-hover:bg-[#ff1020] group-hover:text-white">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-semibold">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/45">{service.body}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="work" className="border-b border-white/10 py-24">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionIntro eyebrow="Recent Work" title="Ideas + Editing = Impact" body="A few of the formats AA Clipping is built around. Your content stays yours; we make it hit harder." />
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff1020]">Work with us <ArrowRight size={15} /></a>
            </div>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {work.map((item, index) => (
                <motion.article key={item.number} initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="group relative min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_70%_35%,rgba(255,16,32,0.35),transparent_28%),linear-gradient(135deg,#160406,#080808_58%,#220509)] p-7">
                  <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#ff1020]/20 bg-[#ff1020]/5 blur-[1px] transition duration-700 group-hover:scale-125" />
                  <div className="absolute bottom-0 right-0 h-1/2 w-1/2 bg-[radial-gradient(circle_at_center,rgba(255,16,32,0.28),transparent_65%)] opacity-70" />
                  <div className="relative flex h-full flex-col justify-between">
                    <span className="text-xs font-medium text-white/40">{item.number}</span>
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.28em] text-[#ff1020]">{item.tag}</span>
                      <h3 className="mt-2 text-3xl font-bold tracking-tight">{item.title}</h3>
                      <p className="mt-2 text-sm text-white/45">{item.body}</p>
                    </div>
                    <div className="mt-7 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition group-hover:border-[#ff1020] group-hover:bg-[#ff1020]"><ArrowRight size={15} /></div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-white/10 bg-[#070707] py-24">
          <div className="mx-auto grid max-w-[1500px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12">
            <div className="relative min-h-[380px] overflow-hidden rounded-3xl border border-[#ff1020]/20 bg-[radial-gradient(circle_at_50%_45%,rgba(255,16,32,0.35),transparent_30%),linear-gradient(145deg,#250509,#070707_60%)]">
              <div className="absolute inset-10 rounded-full border border-[#ff1020]/20" />
              <div className="absolute inset-20 rounded-full border border-white/10" />
              <div className="absolute inset-0 flex items-center justify-center text-center">
                <div>
                  <div className="text-6xl font-black tracking-[-0.08em] text-[#ff1020]">50M+</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/45">Views Generated</div>
                </div>
              </div>
            </div>
            <div className="self-center">
              <SectionIntro eyebrow="About AA Clipping" title="We Turn Good Moments Into Content People Remember." body="AA Clipping is built around short-form editing, creator growth and scalable content systems. We combine fast editing with platform-first thinking so every clip has a reason to exist." />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["50M+ views generated", "300+ clippers", "Tier 1 countries' views", "5+ countries served"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70"><CheckCircle2 size={17} className="shrink-0 text-[#ff1020]" />{item}</div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,16,32,0.16),transparent_45%)]" />
          <div className="relative mx-auto max-w-4xl px-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#ff1020]">Ready when you are</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-6xl">LET&apos;S MAKE YOUR NEXT MOMENT <span className="text-[#ff1020]">VIRAL.</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">Join AA Clipping as a clipper, or continue as a visitor and explore what we do.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#ff1020] px-7 py-3.5 text-sm font-semibold shadow-[0_0_35px_rgba(255,16,32,0.25)]">Join as Clipper <ArrowRight size={16} /></Link>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white/80">Continue as Visitor <Eye size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black py-10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-5 sm:px-8 lg:px-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3"><span className="text-2xl font-black tracking-[-0.08em] text-[#ff1020]">AA</span><span className="text-lg font-semibold tracking-[0.12em]">CLIPPING</span></div>
            <p className="mt-3 max-w-sm text-xs leading-6 text-white/35">Turning moments into viral stories through editing, creative direction and scalable content systems.</p>
          </div>
          <div className="flex items-center gap-4 text-white/40">
            <a href="#contact" aria-label="Email"><Mail size={17} /></a>
            <a href="#services" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="#work" aria-label="YouTube"><Youtube size={17} /></a>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1500px] px-5 text-center text-[10px] uppercase tracking-[0.28em] text-white/25 sm:px-8 lg:px-12">
          © {new Date().getFullYear()} AA Clipping · Founder AARV AGRAWAL
        </div>
      </footer>
    </div>
  );
}

function Metric({ icon: Icon, value, label }: { icon: typeof Eye; value: string; label: string }) {
  return (
    <div className="px-3 first:pl-0">
      <div className="flex items-center gap-2 text-[#ff1020]"><Icon size={16} /><span className="text-lg font-bold sm:text-xl">{value}</span></div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.13em] text-white/35">{label}</div>
    </div>
  );
}

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#ff1020]"><span className="h-px w-7 bg-[#ff1020]" />{eyebrow}</div>
      <h2 className="mt-4 text-4xl font-black uppercase tracking-[-0.04em] sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">{body}</p>
    </div>
  );
}

function CameraVisual() {
  return (
    <div className="order-1 flex min-h-[390px] items-center justify-center lg:order-2 lg:min-h-[600px]">
      <motion.div animate={{ rotateY: [-4, 4, -4], y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} style={{ perspective: 1000 }} className="relative w-full max-w-[720px] [transform-style:preserve-3d]">
        <motion.div animate={{ scale: [1, 1.035, 1], opacity: [0.55, 0.8, 0.55] }} transition={{ duration: 4, repeat: Infinity }} className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff1020]/20 blur-3xl" />
        <div className="relative mx-auto aspect-[1.35/1] w-[92%] rounded-[32px] border border-white/10 bg-[linear-gradient(145deg,#171717,#070707_55%,#220408)] shadow-[0_40px_100px_rgba(0,0,0,0.7)] [transform-style:preserve-3d]">
          <div className="absolute left-[10%] top-[-8%] h-[15%] w-[38%] rounded-t-2xl border border-white/10 bg-[#101010]" />
          <div className="absolute right-[12%] top-[7%] flex h-10 w-16 items-center justify-center rounded-lg border border-white/10 bg-black/70 text-[9px] text-white/35">4K 60</div>
          <div className="absolute left-[7%] top-[15%] h-[10%] w-16 rounded-lg border border-[#ff1020]/20 bg-black/50" />
          <div className="absolute right-[6%] top-[30%] h-[42%] w-4 rounded-full bg-[#ff1020]/20" />
          <div className="absolute left-[12%] top-1/2 h-2 w-20 rounded-full bg-white/10" />
          <div className="absolute bottom-[12%] right-[14%] h-12 w-12 rounded-full border border-white/15 bg-black/80" />

          <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute left-[-7%] top-1/2 flex aspect-square w-[43%] -translate-y-1/2 items-center justify-center rounded-full border-[16px] border-[#0d0d0d] bg-[radial-gradient(circle_at_35%_35%,#4a4a4a_0%,#171717_35%,#050505_70%)] shadow-[0_0_0_5px_rgba(255,16,32,0.35),0_0_70px_rgba(255,16,32,0.35)]">
            <div className="absolute inset-[10%] rounded-full border border-white/10" />
            <div className="h-[58%] w-[58%] rounded-full border-[12px] border-black bg-[radial-gradient(circle_at_35%_30%,#4b4b4b,#050505_62%)] shadow-[inset_0_0_35px_rgba(255,16,32,0.4)]" />
            <div className="absolute right-[13%] top-[16%] h-4 w-4 rounded-full bg-white/40 blur-[2px]" />
          </motion.div>

          <div className="absolute bottom-[-10%] left-[30%] h-12 w-[44%] rounded-b-2xl bg-[#111] shadow-[0_25px_40px_rgba(0,0,0,0.5)]" />
        </div>
        <div className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 -rotate-6 text-3xl font-light italic text-[#ff1020] sm:block">More Views.<br />More Growth.</div>
        <div className="pointer-events-none absolute -left-2 bottom-0 rounded-full border border-[#ff1020]/40 bg-black/70 p-3 text-[#ff1020] shadow-[0_0_30px_rgba(255,16,32,0.18)]"><Camera size={18} /></div>
      </motion.div>
    </div>
  );
}

function LoginPanel() {
  return (
    <motion.aside initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="order-3 rounded-3xl border border-[#ff1020]/45 bg-black/70 p-5 shadow-[0_0_45px_rgba(255,16,32,0.08)] backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm font-bold tracking-[0.08em]"><span className="text-[#ff1020]">AA</span> CLIPPING</div>
      <h3 className="mt-7 text-2xl font-bold">Welcome Back</h3>
      <p className="mt-2 text-xs leading-5 text-white/45">Choose how you want to access the platform.</p>

      <div className="mt-6 grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.03] p-1 text-[11px]">
        <div className="rounded-full bg-[#ff1020] px-3 py-2 text-center font-semibold">Login as Clipper</div>
        <a href="#services" className="rounded-full px-3 py-2 text-center text-white/45 transition hover:text-white">Login as Visitor</a>
      </div>

      <div className="mt-5 space-y-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-xs text-white/30">Email or Username</div>
        <div className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-xs text-white/30">Password</div>
        <div className="flex items-center justify-between text-[10px] text-white/35"><span>Remember me</span><span className="text-[#ff1020]">Forgot password?</span></div>
      </div>

      <Link href="/login" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#ff1020] py-3 text-xs font-semibold shadow-[0_0_25px_rgba(255,16,32,0.22)] transition hover:bg-[#ff2635]">Sign In <ArrowRight size={14} /></Link>
      <div className="my-4 flex items-center gap-3 text-[10px] text-white/20"><span className="h-px flex-1 bg-white/10" />OR<span className="h-px flex-1 bg-white/10" /></div>
      <Link href="/register" className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-xs font-semibold text-white/75 transition hover:border-[#ff1020]/50 hover:text-white"><Users size={14} /> Create Clipper Account</Link>
      <a href="#services" className="mt-3 flex items-center justify-center gap-2 rounded-full border border-white/10 py-3 text-xs font-semibold text-white/45 transition hover:border-white/20 hover:text-white"><Eye size={14} /> Continue as Visitor</a>
      <p className="mt-5 text-center text-[9px] leading-4 text-white/25">No account needed for visitors. Explore services, work and agency information freely.</p>
    </motion.aside>
  );
}
