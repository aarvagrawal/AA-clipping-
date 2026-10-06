"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Eye,
  Instagram,
  LockKeyhole,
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
import { useState, type FormEvent, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/lib/toast";

type LoginMode = "clipper" | "visitor";

const services = [
  {
    icon: Video,
    title: "Short Form Videos",
    body: "Reels, TikToks and YouTube Shorts built to stop the scroll.",
  },
  {
    icon: Youtube,
    title: "YouTube Editing",
    body: "Long-form edits, highlights, thumbnails and creator content.",
  },
  {
    icon: Instagram,
    title: "Social Media Content",
    body: "Fast, polished content designed around each platform.",
  },
  {
    icon: Sparkles,
    title: "Brand & Business",
    body: "Professional edits for brands, products and services.",
  },
  {
    icon: Zap,
    title: "Podcast Editing",
    body: "Clean cuts, captions, hooks and short-form repurposing.",
  },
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
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_58%_18%,rgba(255,16,32,.18),transparent_28%),radial-gradient(circle_at_5%_70%,rgba(120,0,10,.16),transparent_30%)]" />

      <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
            <span className="text-2xl font-black tracking-[-.08em] text-[#ff1020]">AA</span>
            <span className="text-lg font-semibold tracking-[.12em]">CLIPPING</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a href="#top" className="transition hover:text-white">Home</a>
            <a href="#services" className="transition hover:text-white">Services</a>
            <a href="#work" className="transition hover:text-white">Work</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#contact" className="transition hover:text-white">Contact</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/login" className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 transition hover:border-[#ff1020]/60 hover:text-white">
              Sign In
            </Link>
            <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#ff1020] px-5 py-2.5 text-sm font-semibold shadow-[0_0_30px_rgba(255,16,32,.3)] transition hover:bg-[#ff2635]">
              Get Started <ArrowRight size={15} />
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-full border border-white/10 p-2 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="border-t border-white/10 bg-black/95 px-5 py-5 md:hidden"
          >
            <div className="flex flex-col gap-4 text-sm text-white/75">
              {[
                ["Home", "#top"],
                ["Services", "#services"],
                ["Work", "#work"],
                ["About", "#about"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
              <Link href="/login" className="rounded-xl border border-white/15 px-4 py-3 text-center">Login as Clipper</Link>
              <Link href="/visitor" className="rounded-xl border border-[#ff1020]/30 px-4 py-3 text-center">Login as Visitor</Link>
              <Link href="/register" className="rounded-xl bg-[#ff1020] px-4 py-3 text-center font-semibold">Join as Clipper</Link>
            </div>
          </motion.div>
        )}
      </header>

      <main id="top" className="relative z-10">
        <section className="relative isolate min-h-screen overflow-hidden border-b border-white/10 pt-20">
          {/* Full-screen camera background */}
          <div className="absolute inset-0 -z-20 overflow-hidden bg-black">
            <motion.img
              src="/landing/aa-camera.webp"
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{
                opacity: 1,
                scale: [1.12, 1.17, 1.12],
                rotate: [0, 0.8, -0.8, 0],
              }}
              transition={{
                opacity: { duration: 1.2 },
                scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 18, repeat: Infinity, ease: "linear" },
              }}
              className="absolute inset-0 h-full w-full object-cover object-[54%_50%] sm:object-[53%_50%] lg:object-[52%_50%]"
            />
            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.88)_0%,rgba(0,0,0,.62)_30%,rgba(0,0,0,.18)_58%,rgba(0,0,0,.78)_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.7)_0%,transparent_28%,rgba(0,0,0,.22)_58%,rgba(0,0,0,.92)_100%)]" />

            {/* Animated red fire/glow behind the camera */}
            <motion.div
              className="absolute left-1/2 top-1/2 h-[45vw] w-[45vw] max-h-[760px] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,35,25,.34)_0%,rgba(255,20,20,.18)_30%,rgba(255,10,10,.06)_58%,transparent_72%)] blur-2xl"
              animate={{ scale: [0.9, 1.08, 0.94, 1.04, 0.9], opacity: [0.55, 0.9, 0.62, 0.82, 0.55] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute left-[52%] top-[52%] h-[30vw] w-[30vw] max-h-[500px] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-[#ff1020]/25 shadow-[0_0_100px_rgba(255,16,32,.32)]"
              animate={{ rotate: 360, scale: [0.94, 1.08, 0.94] }}
              transition={{ rotate: { duration: 24, repeat: Infinity, ease: "linear" }, scale: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
            />
          </div>

          <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-[1500px] flex-col justify-center px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px]">
              <div className="max-w-3xl">
                <Reveal>
                  <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.28em] text-[#ff1020]">
                    <span className="h-px w-8 bg-[#ff1020]" />
                    Video Editing & Short Form Agency
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <h1 className="max-w-4xl text-6xl font-black leading-[.88] tracking-[-.07em] sm:text-7xl lg:text-8xl xl:text-[104px]">
                    <span className="text-[#ff1020]">AA</span> CLIPPING
                  </h1>
                </Reveal>

                <Reveal delay={0.16}>
                  <h2 className="mt-7 max-w-2xl text-2xl font-semibold uppercase leading-tight tracking-[.1em] text-white/90 sm:text-3xl lg:text-4xl">
                    Turning moments into <span className="text-[#ff1020]">viral</span> stories.
                  </h2>
                </Reveal>

                <Reveal delay={0.24}>
                  <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                    We help creators, brands and businesses turn raw moments into scroll-stopping short-form content.
                  </p>
                </Reveal>

                <Reveal delay={0.32}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/register" className="inline-flex items-center gap-3 rounded-full bg-[#ff1020] px-6 py-3.5 text-sm font-semibold shadow-[0_0_35px_rgba(255,16,32,.35)] transition hover:bg-[#ff2635]">
                      Get Started <ArrowRight size={17} />
                    </Link>
                    <a href="#work" className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/20 px-6 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-sm transition hover:border-white/45">
                      Explore Work <Play size={15} fill="currentColor" />
                    </a>
                  </div>
                </Reveal>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.8 }}
                  className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 bg-black/20 py-5 backdrop-blur-sm"
                >
                  <Metric icon={Eye} value="50M+" label="Views Generated" />
                  <Metric icon={Users} value="300+" label="Clippers" />
                  <Metric icon={Zap} value="Tier 1" label="Countries' Views" />
                </motion.div>
              </div>

              <LoginPanel />
            </div>

            <div className="pointer-events-none mt-8 flex items-center justify-center gap-2 text-[9px] uppercase tracking-[.35em] text-white/40 lg:absolute lg:bottom-5 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
              <ArrowDown size={13} className="animate-bounce" /> Scroll to explore
            </div>
          </div>
        </section>

        <section id="services" className="border-b border-white/10 bg-[#070707] py-24">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <SectionIntro eyebrow="Our Services" title="What We Do" body="From short-form content to full video editing, we handle the creative side so you can focus on growth." />
            <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl border border-[#ff1020]/20 bg-black">
                <img src="/landing/aa-editing.webp" alt="AA Clipping editing setup" className="h-full min-h-[330px] w-full object-cover opacity-90 transition duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-xs uppercase tracking-[.28em] text-white/60">Edit. Refine. Publish.</div>
              </motion.div>
              <div className="grid gap-4 sm:grid-cols-2">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <motion.article key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="group rounded-2xl border border-white/10 bg-[#0b0b0b] p-6 transition hover:-translate-y-1 hover:border-[#ff1020]/50">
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
          </div>
        </section>

        <section id="work" className="border-b border-white/10 py-24">
          <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionIntro eyebrow="Recent Work" title="Ideas + Editing = Impact" body="Formats built for creators, brands and social campaigns." />
              <Link href="/register" className="inline-flex items-center gap-2 text-sm font-semibold text-[#ff1020]">Work with us <ArrowRight size={15} /></Link>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
              <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl border border-[#ff1020]/20 bg-black">
                <img src="/landing/aa-camera.webp" alt="Cinematic AA Clipping camera visual" className="h-full min-h-[360px] w-full object-cover object-center transition duration-700 hover:scale-105" />
              </motion.div>
              <div className="grid gap-4 sm:grid-cols-2">
                {work.map((item, index) => (
                  <motion.article key={item.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group relative min-h-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_75%_30%,rgba(255,16,32,.3),transparent_28%),linear-gradient(135deg,#160406,#080808_60%,#220509)] p-6">
                    <span className="text-xs text-white/35">{item.number}</span>
                    <div className="mt-12">
                      <span className="text-[10px] font-semibold tracking-[.28em] text-[#ff1020]">{item.tag}</span>
                      <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                      <p className="mt-1 text-xs text-white/45">{item.body}</p>
                    </div>
                    <ArrowRight size={15} className="absolute bottom-5 right-5 text-white/35 transition group-hover:translate-x-1 group-hover:text-[#ff1020]" />
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-white/10 bg-[#070707] py-24">
          <div className="mx-auto grid max-w-[1500px] gap-14 px-5 sm:px-8 lg:grid-cols-[.95fr_1.05fr] lg:px-12">
            <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-3xl border border-[#ff1020]/20 bg-black">
              <img src="/landing/aa-editing.webp" alt="AA Clipping cinematic editing workspace" className="h-full min-h-[390px] w-full object-cover object-center" />
            </motion.div>
            <div className="self-center">
              <SectionIntro eyebrow="About AA Clipping" title="We Turn Good Moments Into Content People Remember." body="AA Clipping is built around short-form editing, creator growth and scalable content systems. We combine fast editing with platform-first thinking so every clip has a reason to exist." />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["50M+ views generated", "300+ clippers", "Tier 1 countries' views", "5+ countries served"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
                    <CheckCircle2 size={17} className="shrink-0 text-[#ff1020]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden border-b border-white/10 py-28">
          <div className="absolute inset-0 bg-[url('/landing/aa-camera.webp')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative mx-auto max-w-4xl px-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[.32em] text-[#ff1020]">Ready when you are</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-.04em] sm:text-6xl">LET&apos;S MAKE YOUR NEXT MOMENT <span className="text-[#ff1020]">VIRAL.</span></h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">Join AA Clipping as a clipper, or enter visitor mode to explore the agency.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-[#ff1020] px-7 py-3.5 text-sm font-semibold">Join as Clipper <ArrowRight size={16} /></Link>
              <Link href="/visitor" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white/80">Login as Visitor <Eye size={16} /></Link>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="relative z-10 border-t border-white/10 bg-black py-10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <div>
            <div className="flex items-center gap-3"><span className="text-2xl font-black tracking-[-.08em] text-[#ff1020]">AA</span><span className="text-lg font-semibold tracking-[.12em]">CLIPPING</span></div>
            <p className="mt-3 max-w-sm text-xs leading-6 text-white/35">Turning moments into viral stories through editing and scalable content systems.</p>
            <p className="mt-3 text-[10px] uppercase tracking-[.25em] text-white/25">Founder · AARV AGRAWAL</p>
          </div>
          <div className="flex items-center gap-4 text-white/40">
            <a href="#contact" aria-label="Contact"><Mail size={17} /></a>
            <a href="#services" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="#work" aria-label="YouTube"><Youtube size={17} /></a>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1500px] px-5 text-center text-[10px] uppercase tracking-[.28em] text-white/25 sm:px-8 lg:px-12">© {new Date().getFullYear()} AA Clipping · All rights reserved.</div>
      </footer>
    </div>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay }}>{children}</motion.div>;
}

function Metric({ icon: Icon, value, label }: { icon: typeof Eye; value: string; label: string }) {
  return (
    <div className="px-3 first:pl-0">
      <div className="flex items-center gap-2 text-[#ff1020]"><Icon size={16} /><span className="text-lg font-bold sm:text-xl">{value}</span></div>
      <div className="mt-1 text-[10px] uppercase tracking-[.13em] text-white/35">{label}</div>
    </div>
  );
}

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.28em] text-[#ff1020]"><span className="h-px w-7 bg-[#ff1020]" />{eyebrow}</div>
      <h2 className="mt-4 text-4xl font-black uppercase tracking-[-.04em] sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">{body}</p>
    </div>
  );
}

function LoginPanel() {
  const router = useRouter();
  const toast = useToast();
  const supabase = createClient();
  const [mode, setMode] = useState<LoginMode>("clipper");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });

    if (authError || !data.user) {
      setLoading(false);
      const message = authError?.message?.toLowerCase().includes("invalid") ? "Wrong email or password." : "Could not sign you in. Please try again.";
      setError(message);
      toast.push("error", message);
      return;
    }

    const { data: profile, error: profileError } = await supabase.from("profiles").select("role,status").eq("id", data.user.id).single();

    if (profileError || !profile) {
      setLoading(false);
      setError("Your account profile is missing. Please contact support.");
      return;
    }

    if (profile.status && profile.status !== "active") {
      setLoading(false);
      setError("Your account is not active yet.");
      return;
    }

    toast.push("success", "Welcome back.");
    router.push(profile.role === "admin" ? "/admin" : "/dashboard");
    router.refresh();
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: 25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className="w-full max-w-[390px] justify-self-center rounded-3xl border border-[#ff1020]/45 bg-black/80 p-5 shadow-[0_0_45px_rgba(255,16,32,.12)] backdrop-blur-xl lg:justify-self-end"
    >
      <div className="flex items-center gap-2 text-sm font-bold tracking-[.08em]"><span className="text-[#ff1020]">AA</span> CLIPPING</div>
      <h3 className="mt-7 text-2xl font-bold">{mode === "clipper" ? "Welcome Back" : "Visitor Access"}</h3>
      <p className="mt-2 text-xs leading-5 text-white/45">{mode === "clipper" ? "Choose how you want to access your account." : "Explore AA Clipping without clipper tools or an account."}</p>

      <div className="mt-6 grid grid-cols-2 rounded-full border border-white/10 bg-white/[.03] p-1 text-[11px]">
        <button type="button" onClick={() => { setMode("clipper"); setError(""); }} className={`rounded-full px-3 py-2 font-semibold transition ${mode === "clipper" ? "bg-[#ff1020] text-white" : "text-white/45 hover:text-white"}`}>Login as Clipper</button>
        <button type="button" onClick={() => { setMode("visitor"); setError(""); }} className={`rounded-full px-3 py-2 transition ${mode === "visitor" ? "bg-white/10 text-white" : "text-white/45 hover:text-white"}`}>Login as Visitor</button>
      </div>

      {mode === "clipper" ? (
        <form onSubmit={signIn} className="mt-5 space-y-3" noValidate>
          <label className="block">
            <span className="mb-1.5 block text-[11px] text-white/60">Email</span>
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" placeholder="Enter your email" className="w-full rounded-xl border border-white/10 bg-white/[.025] px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#ff1020]/60" />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[11px] text-white/60">Password</span>
            <div className="relative">
              <input value={password} onChange={(event) => setPassword(event.target.value)} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" className="w-full rounded-xl border border-white/10 bg-white/[.025] px-4 py-3 pr-12 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#ff1020]/60" />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password" className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white">{showPassword ? <LockKeyhole size={15} /> : <Eye size={15} />}</button>
            </div>
          </label>

          <div className="flex justify-end text-[10px]"><Link href="/forgot-password" className="text-[#ff1020] hover:underline">Forgot password?</Link></div>
          {error && <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-300">{error}</div>}

          <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff1020] py-3 text-xs font-semibold shadow-[0_0_25px_rgba(255,16,32,.22)] transition hover:bg-[#ff2635] disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Signing in…" : "Sign In"}<ArrowRight size={14} />
          </button>

          <div className="my-4 flex items-center gap-3 text-[10px] text-white/20"><span className="h-px flex-1 bg-white/10" />OR<span className="h-px flex-1 bg-white/10" /></div>
          <Link href="/register" className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-xs font-semibold text-white/75 transition hover:border-[#ff1020]/50 hover:text-white"><Users size={14} />Create Clipper Account</Link>
        </form>
      ) : (
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl border border-[#ff1020]/20 bg-[#ff1020]/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold"><Eye size={16} className="text-[#ff1020]" /> Visitor access</div>
            <p className="mt-2 text-xs leading-5 text-white/45">No account is needed. Visitor mode opens a separate experience and keeps clipper dashboard features hidden.</p>
          </div>
          <Link href="/visitor" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ff1020] py-3 text-xs font-semibold shadow-[0_0_25px_rgba(255,16,32,.22)] hover:bg-[#ff2635]">Enter Visitor Mode <ArrowRight size={14} /></Link>
          <button type="button" onClick={() => setMode("clipper")} className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-xs text-white/65 hover:text-white"><BadgeCheck size={14} /> Login as Clipper</button>
        </div>
      )}
    </motion.aside>
  );
}
