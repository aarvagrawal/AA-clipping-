"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import LogoMark from "@/components/LogoMark";

const links = [
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      {pathname !== "/" && <div className="topline"><span className="status-pip" /> Built for independent businesses across the UK</div>}
      <header className={pathname === "/" ? "site-header site-header-home" : "site-header"}>
        <div className="nav-wrap">
          <Link href="/" className="brand" aria-label="Calder Automation home" onClick={() => setOpen(false)}>
            <LogoMark size="md" />
            <span className="brand-name">CALDER AUTOMATION<span className="brand-period">.</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={pathname === link.href ? "nav-link active" : "nav-link"}>{link.label}</Link>
            ))}
          </nav>
          <a className="nav-contact" href="/#contact-form">
            <span>Get in touch</span><ArrowUpRight size={15} />
          </a>
          <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} aria-label="Mobile navigation">
              {links.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16} /></Link>
              ))}
              <a href="/#contact-form" onClick={() => setOpen(false)}>Get in touch<ArrowUpRight size={16} /></a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <main>{children}</main>
      <footer className="site-footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href="/" className="brand footer-brand">
              <LogoMark size="sm" />
              <span className="brand-name">CALDER AUTOMATION<span className="brand-period">.</span></span>
            </Link>
            <p>Less busywork. More business.<br />Practical AI systems for the people<br />who keep local business moving.</p>
          </div>
          <div className="footer-column">
            <span className="footer-label">EXPLORE</span>
            <Link href="/solutions">Solutions</Link>
            <Link href="/about">About Calder Automation</Link>
            <Link href="/#sectors">Who we help</Link>
          </div>
          <div className="footer-column">
            <span className="footer-label">SAY HELLO</span>
            <a className="footer-email" href="mailto:contactcalderautomation@gmail.com">contactcalderautomation@gmail.com</a>
            <span className="footer-note">Send us a note about your business.</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Calder Automation. All rights reserved.</span>
          <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
          <span className="footer-location">Made for local business.</span>
        </div>
      </footer>
    </>
  );
}
