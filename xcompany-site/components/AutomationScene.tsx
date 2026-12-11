"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Check, Clock3, MessageCircle, MoreHorizontal, Paperclip, Send } from "lucide-react";

export default function AutomationScene() {
  const host = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: host, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <motion.div ref={host} className="automation-scene" style={reduce ? undefined : { y }} aria-label="Example customer inbox showing an enquiry and suggested reply">
      <div className="inbox-window">
        <div className="inbox-topbar">
          <div className="inbox-brand"><span className="inbox-brand-mark">N</span><span><b>North Street Café</b><small>Example workspace</small></span></div>
          <div className="inbox-top-actions"><span className="inbox-open"><i /> Open</span><MoreHorizontal size={17} /></div>
        </div>
        <div className="inbox-content">
          <aside className="inbox-sidebar">
            <div className="inbox-side-heading"><span>INBOX</span><span>03</span></div>
            <div className="inbox-filter active">All messages <b>3</b></div>
            <div className="inbox-filter">Needs a reply <b>1</b></div>
            <div className="inbox-filter">Bookings <b>2</b></div>
            <div className="inbox-list-label">RECENT</div>
            <div className="inbox-person selected"><span className="inbox-avatar avatar-sage">J</span><span><b>Jamie R.</b><small>Opening times?</small></span><i>09:41</i></div>
            <div className="inbox-person"><span className="inbox-avatar avatar-sand">A</span><span><b>Alex M.</b><small>Table for two</small></span><i>09:28</i></div>
            <div className="inbox-person"><span className="inbox-avatar avatar-blue">S</span><span><b>Sam P.</b><small>Menu question</small></span><i>Yesterday</i></div>
          </aside>
          <section className="inbox-conversation">
            <div className="inbox-conversation-head"><span className="inbox-avatar avatar-sage">J</span><span><b>Jamie R.</b><small>WhatsApp enquiry · Today</small></span><span className="inbox-assigned">ASSISTED REPLY</span></div>
            <div className="inbox-thread">
              <span className="inbox-date">TODAY · 09:41</span>
              <div className="message-bubble incoming">Hi! Are you open on Sunday?</div>
              <div className="reply-note"><span><Check size={12} /> Suggested reply</span><small>Based on the café's saved opening hours</small></div>
              <div className="message-bubble outgoing">Hi Jamie! Yes — we're open Sunday from 9am to 4pm. Would you like me to share the menu?</div>
              <div className="inbox-message-meta"><Check size={11} /> Ready to send <span>09:41</span></div>
            </div>
            <div className="inbox-compose"><span><Paperclip size={14} /> Reply to Jamie…</span><span className="send-icon"><Send size={14} /></span></div>
          </section>
        </div>
        <div className="inbox-footer"><span><Clock3 size={12} /> Replies use information approved by the business</span><span className="inbox-footer-status"><i /> Human handover available</span></div>
      </div>
      <motion.div className="inbox-side-note" initial={false} animate={reduce ? {} : { y: [0, -4, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
        <span className="inbox-note-icon"><MessageCircle size={15} /></span><span><b>One less message to manage</b><small>A simple example of a first response</small></span><ArrowUpRight size={14} />
      </motion.div>
    </motion.div>
  );
}
