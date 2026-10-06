"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const A = "/landing";

const services = [
  { title: "SHORT-FORM EDITING", text: "Fast, retention-focused edits built for Reels, Shorts and TikTok.", image: `${A}/aa-editor.svg` },
  { title: "CREATOR CLIPPING", text: "A distributed clipping network turning long-form content into high-volume short-form output.", image: `${A}/aa-creator.svg` },
  { title: "BRAND CONTENT", text: "Cinematic social assets designed to make brands look sharper and move faster.", image: `${A}/aa-brand.svg` },
  { title: "PERFORMANCE ANALYTICS", text: "Track views, output and momentum with a simple performance-first workflow.", image: `${A}/aa-analytics.svg` },
];

export function LandingExperience() {
  return (
    <div className="landing-root min-h-screen overflow-x-hidden bg-[#050505] text-white selection:bg-[#ff1020]">
      <header className="landing-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 lg:px-12">
          <a href="#top" className="flex items-center gap-3"><b className="text-2xl text-[#ff1020]">AA</b><b className="tracking-[.12em]">CLIPPING</b></a>
          <nav className="hidden gap-8 text-sm text-white/65 md:flex">{[['Home','#top'],['Services','#services'],['Work','#work'],['About','#about'],['Contact','#contact']].map(([x,h])=><a key={h} href={h} className="hover:text-white">{x}</a>)}</nav>
          <div className="hidden gap-3 md:flex"><Link href="/login" className="rounded-full border border-white/15 px-5 py-2.5 text-sm">Sign In</Link><Link href="/register" className="rounded-full bg-[#ff1020] px-5 py-2.5 text-sm font-semibold">Get Started →</Link></div>
          <div className="flex gap-2 md:hidden"><Link href="/login" className="rounded-full border border-white/15 px-4 py-2 text-xs">Sign In</Link><Link href="/visitor" className="rounded-full bg-[#ff1020] px-4 py-2 text-xs">Visitor</Link></div>
        </div>
      </header>

      <main id="top">
        <section className="landing-hero relative min-h-screen overflow-hidden border-b border-white/10 pt-20">
          <div className="absolute inset-0 -z-10">
            <motion.div initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:[1.04,1.08,1.04]}} transition={{opacity:{duration:1},scale:{duration:10,repeat:Infinity}}} className="absolute inset-0"><Image src={`${A}/aa-camera.webp`} alt="AA Clipping cinematic camera" fill priority className="landing-hero-camera object-cover object-[58%_50%]"/></motion.div>
            <div className="absolute inset-0 bg-black/20"/><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.72),rgba(0,0,0,.36)_38%,rgba(0,0,0,.08)_64%,rgba(0,0,0,.62))]"/><div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5),transparent_32%,rgba(0,0,0,.84))]"/>
            <motion.div className="absolute left-[58%] top-[54%] h-[30vw] w-[30vw] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ff1020]/35 shadow-[0_0_90px_rgba(255,16,32,.35)]" animate={{rotate:360,scale:[.95,1.08,.95]}} transition={{rotate:{duration:24,repeat:Infinity,ease:'linear'},scale:{duration:5,repeat:Infinity}}}/>
            <motion.div className="absolute left-[58%] top-[54%] h-[45vw] w-[45vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff1020]/20 blur-3xl" animate={{scale:[.85,1.1,.9],opacity:[.35,.75,.4]}} transition={{duration:5,repeat:Infinity}}/>
          </div>
          <div className="landing-hero-content mx-auto grid min-h-[calc(100vh-80px)] max-w-[1500px] items-center gap-10 px-5 py-12 lg:grid-cols-[1fr_390px] lg:px-12">
            <div className="max-w-3xl">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[.28em] text-[#ff1020]">— Video Editing & Short Form Agency</p>
              <h1 className="text-6xl font-black leading-[.88] tracking-[-.07em] sm:text-7xl lg:text-8xl"><span className="text-[#ff1020]">AA</span> CLIPPING</h1>
              <h2 className="mt-7 text-2xl font-semibold uppercase tracking-[.1em] sm:text-4xl">Turning moments into <span className="text-[#ff1020]">viral</span> stories.</h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">We help creators, brands and businesses turn raw moments into scroll-stopping short-form content.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link href="/register" className="rounded-full bg-[#ff1020] px-6 py-3.5 font-semibold">Get Started →</Link><a href="#work" className="rounded-full border border-white/25 px-6 py-3.5 font-semibold">Explore Work</a></div>
              <div className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 bg-black/25 py-5"><Metric value="50M+" label="Views Generated"/><Metric value="300+" label="Clippers"/><Metric value="Tier 1" label="Countries' Views"/></div>
            </div>
            <div className="landing-portal rounded-[28px] border border-[#ff1020]/35 bg-black/55 p-6 backdrop-blur-xl shadow-[0_0_60px_rgba(255,16,32,.15)]"><div className="text-xs font-semibold uppercase tracking-[.25em] text-[#ff1020]">AA Clipping Portal</div><h3 className="mt-3 text-2xl font-bold">Enter the network.</h3><p className="mt-2 text-sm leading-6 text-white/50">Clippers can submit and track content. Visitors can explore the agency.</p><div className="mt-7 grid gap-3"><Link href="/login" className="rounded-xl bg-[#ff1020] px-5 py-3.5 text-center text-sm font-semibold">Login as Clipper</Link><Link href="/visitor" className="rounded-xl border border-white/15 px-5 py-3.5 text-center text-sm font-semibold">Login as Visitor</Link></div><div className="mt-7 border-t border-white/10 pt-5 text-center text-[10px] uppercase tracking-[.2em] text-white/30">50M+ views · 300+ clippers</div></div>
          </div>
        </section>

        <section id="services" className="border-b border-white/10 bg-[#070707] py-24"><div className="mx-auto max-w-[1500px] px-5 lg:px-12"><Intro eyebrow="Our Services" title="What We Do" body="From short-form content to full video editing, we handle the creative side so you can focus on growth."/><div className="mt-12 grid gap-5 md:grid-cols-2">{services.map((s,i)=><motion.article key={s.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} whileHover={{y:-5}} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0b]"><div className="relative aspect-[16/9]"><Image src={s.image} alt={s.title} fill className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"/></div><div className="p-7"><h3 className="font-semibold tracking-wide">{s.title}</h3><p className="mt-2 text-sm leading-6 text-white/45">{s.text}</p></div></motion.article>)}</div></div></section>

        <section id="work" className="border-b border-white/10 py-24"><div className="mx-auto max-w-[1500px] px-5 lg:px-12"><Intro eyebrow="Recent Work" title="Ideas + Editing = Impact" body="Formats built for creators, brands and social campaigns."/><div className="mt-12 grid gap-5 md:grid-cols-3">{services.slice(0,3).map((s,i)=><motion.article key={s.title} whileHover={{y:-6}} className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-black"><Image src={s.image} alt={s.title} fill className="object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"/><div className="absolute bottom-0 p-7"><div className="text-[10px] font-bold tracking-[.25em] text-[#ff1020]">CASE STUDY 0{i+1}</div><h3 className="mt-2 text-2xl font-bold">{s.title}</h3></div></motion.article>)}</div></div></section>

        <section id="about" className="border-b border-white/10 bg-[#070707] py-24"><div className="mx-auto grid max-w-[1500px] gap-12 px-5 lg:grid-cols-[1fr_1.05fr] lg:px-12"><div className="relative min-h-[390px] overflow-hidden rounded-3xl border border-[#ff1020]/25"><Image src={`${A}/aa-creator.svg`} alt="Creator content" fill className="object-cover"/></div><div className="self-center"><Intro eyebrow="About AA Clipping" title="We Turn Good Moments Into Content People Remember." body="AA Clipping is built around short-form editing, creator growth and scalable content systems. We combine fast editing with platform-first thinking so every clip has a reason to exist."/><div className="mt-8 grid gap-3 sm:grid-cols-2">{['50M+ views generated','300+ clippers','Tier 1 countries’ views','Founder · AARV AGRAWAL'].map(x=><div key={x} className="rounded-xl border border-white/10 p-4 text-sm text-white/70"><span className="mr-2 text-[#ff1020]">✓</span>{x}</div>)}</div></div></div></section>

        <section id="contact" className="relative overflow-hidden border-b border-white/10 py-28"><div className="absolute inset-0"><Image src={`${A}/aa-analytics.svg`} alt="Analytics" fill className="object-cover opacity-35"/><div className="absolute inset-0 bg-black/80"/></div><div className="relative mx-auto max-w-6xl px-5"><p className="text-xs font-semibold uppercase tracking-[.32em] text-[#ff1020]">Growth in motion</p><h2 className="mt-5 text-4xl font-black uppercase sm:text-6xl">LET&apos;S MAKE YOUR NEXT MOMENT <span className="text-[#ff1020]">VIRAL.</span></h2><p className="mt-5 max-w-2xl text-white/50">Join AA Clipping as a clipper, or enter visitor mode to explore the agency.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/register" className="rounded-full bg-[#ff1020] px-7 py-3.5 font-semibold">Join as Clipper →</Link><Link href="/visitor" className="rounded-full border border-white/15 px-7 py-3.5">Login as Visitor</Link></div></div></section>
      </main>
      <footer className="border-t border-white/10 bg-black py-10"><div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-5 lg:flex-row lg:justify-between lg:px-12"><div><div className="font-semibold tracking-[.12em]"><span className="text-[#ff1020]">AA</span> CLIPPING</div><p className="mt-3 text-xs text-white/35">Turning moments into viral stories through editing and scalable content systems.</p><p className="mt-3 text-[10px] uppercase tracking-[.25em] text-white/25">Founder · AARV AGRAWAL</p></div><div className="text-xs text-white/30">© 2026 AA Clipping</div></div></footer>
    </div>
  );
}

function Metric({value,label}:{value:string;label:string}){return <div className="px-3 first:pl-0"><div className="text-xl font-bold text-[#ff1020]">{value}</div><div className="mt-1 text-[10px] uppercase tracking-[.13em] text-white/35">{label}</div></div>}
function Intro({eyebrow,title,body}:{eyebrow:string;title:string;body:string}){return <div><div className="text-xs font-semibold uppercase tracking-[.28em] text-[#ff1020]">— {eyebrow}</div><h2 className="mt-4 text-4xl font-black uppercase sm:text-5xl">{title}</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-white/45 sm:text-base">{body}</p></div>}
