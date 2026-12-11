"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, Headphones, Mail, MessageCircle, TrendingUp } from "lucide-react";

const nodes = [
  { className: "node-whatsapp", title: "WhatsApp", subtitle: "Receptionist", note: "Never miss a lead again", Icon: MessageCircle },
  { className: "node-bookings", title: "Bookings &", subtitle: "Appointments", note: "Let clients book instantly", Icon: CalendarDays },
  { className: "node-support", title: "AI Customer", subtitle: "Support", note: "Answer queries 24/7", Icon: Headphones },
  { className: "node-leads", title: "Lead Follow-Ups", subtitle: "", note: "Turn more leads into sales", Icon: TrendingUp },
  { className: "node-email", title: "Automated", subtitle: "Emails", note: "Keep your customers in the loop", Icon: Mail },
];

export default function AutomationScene() {
  const reduce = useReducedMotion();
  return (
    <div className="automation-scene automation-hub" aria-label="Three dimensional XCompany automation hub connected to five business automation services">
      <div className="hub-aura" />
      <div className="hub-orbit orbit-one" />
      <div className="hub-orbit orbit-two" />
      <div className="hub-orbit orbit-three" />
      <div className="hub-platform platform-base"><span /></div>
      <div className="hub-platform platform-top"><span /></div>
      <motion.div className="hub-cube-wrap" animate={reduce ? undefined : { y: [0, -9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <div className="hub-cube"><span>X</span></div>
      </motion.div>
      {nodes.map(({ className, title, subtitle, note, Icon }, i) => (
        <motion.div key={className} className={`hub-node ${className}`} animate={reduce ? undefined : { y: [0, i % 2 ? -5 : 5, 0] }} transition={{ duration: 4 + i * .35, repeat: Infinity, ease: "easeInOut", delay: i * .18 }}>
          <span className="hub-node-icon"><Icon size={24} strokeWidth={2.2} /></span>
          <span className="hub-node-copy"><b>{title}<br />{subtitle}</b><small>{note}</small></span>
        </motion.div>
      ))}
      <div className="hub-floor-glow" />
    </div>
  );
}
