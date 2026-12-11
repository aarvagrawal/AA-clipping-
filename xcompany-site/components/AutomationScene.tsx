"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, CalendarDays, Mail, MessageCircle, ShoppingCart } from "lucide-react";
import LogoMark from "@/components/LogoMark";

const nodes = [
  { className: "node-email", title: "Email", subtitle: "Automation", Icon: Mail },
  { className: "node-whatsapp", title: "WhatsApp", subtitle: "Automation", Icon: MessageCircle },
  { className: "node-bookings", title: "Booking", subtitle: "Automation", Icon: CalendarDays },
  { className: "node-data", title: "Data", subtitle: "Automation", Icon: BarChart3 },
  { className: "node-sales", title: "Sales", subtitle: "Automation", Icon: ShoppingCart },
];

export default function AutomationScene() {
  const reduce = useReducedMotion();
  return (
    <div className="automation-scene automation-hub hero-exact-hub" aria-label="Calder Automation hub connected to email, WhatsApp, booking, data and sales automation">
      <div className="hub-aura" />
      <div className="hub-orbit orbit-one" />
      <div className="hub-orbit orbit-two" />
      <div className="hub-orbit orbit-three" />
      <div className="hub-platform platform-base"><span /></div>
      <div className="hub-platform platform-top"><span /></div>
      <motion.div className="hub-cube-wrap" animate={reduce ? undefined : { y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        <div className="hub-cube"><LogoMark size="lg" /></div>
      </motion.div>
      {nodes.map(({ className, title, subtitle, Icon }, i) => (
        <motion.div key={className} className={`hub-node ${className}`} animate={reduce ? undefined : { y: [0, i % 2 ? -4 : 4, 0] }} transition={{ duration: 4 + i * .3, repeat: Infinity, ease: "easeInOut", delay: i * .16 }}>
          <span className="hub-node-icon"><Icon size={23} strokeWidth={2.2} /></span>
          <span className="hub-node-copy"><b>{title}<br />{subtitle}</b></span>
        </motion.div>
      ))}
      <div className="hub-floor-glow" />
    </div>
  );
}
