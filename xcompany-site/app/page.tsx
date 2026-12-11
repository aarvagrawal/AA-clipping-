"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, CalendarCheck, Check, ChevronDown,
  Coffee, Headphones, MessageCircle, Network, Scissors, ShieldCheck,
  Sparkles, Store, Wrench, Dumbbell, Zap, Users,
} from "lucide-react";
import AutomationScene from "@/components/AutomationScene";
import Reveal from "@/components/Reveal";
import { SITE, services, sectors, faqs } from "@/lib/site";
import LogoMark from "@/components/LogoMark";
import ContactForm from "@/components/ContactForm";
import TestimonialPlaceholder from "@/components/TestimonialPlaceholder";

const serviceIcons = [MessageCircle, Headphones, CalendarCheck, Zap, Network, Sparkles];
const sectorIcons = [Coffee, Scissors, Wrench, Store, Dumbbell, ShieldCheck];
const whatsappReady = /^\+?[0-9]{8,15}$/.test(SITE.whatsapp.replace(/[\s()-]/g, ""));
const whatsappHref = whatsappReady ? `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}` : undefined;
const bookingHref = SITE.bookingUrl.startsWith("https://") ? SITE.bookingUrl : "#contact-form";

function FlowCard() {
  return (
    <div className="flow-demo">
      <div className="flow-demo-top">
        <div><span className="live-dot" /> A CUSTOMER ENQUIRY / EXAMPLE</div>
        <span className="flow-demo-id">WHATSAPP</span>
      </div>
      <div className="flow-steps">
        <div className="flow-node">
          <span className="flow-icon whatsapp"><MessageCircle size={18} /></span>
          <div><b>Customer message</b><small>“Hi, are you open today?”</small></div>
          <span className="flow-node-state">01</span>
        </div>
        <div className="flow-connector"><span /><i /></div>
        <div className="flow-node flow-node-active">
          <span className="flow-icon ai"><Sparkles size={18} /></span>
          <div><b>Checks the café's details</b><small>Uses the opening hours the owner provided</small></div>
          <span className="flow-node-state green">02</span>
        </div>
        <div className="flow-connector"><span /><i /></div>
        <div className="flow-node">
          <span className="flow-icon crm"><Check size={18} /></span>
          <div><b>Reply is ready</b><small>A team member can review or take over</small></div>
          <span className="flow-node-state">03</span>
        </div>
      </div>
      <div className="flow-demo-bottom"><span><Check size={13} /> Your team stays in control</span><span>Illustrative example</span></div>
    </div>
  );
}
function FAQItem({ question, answer, open, onClick }: { question: string; answer: string; open: boolean; onClick: () => void }) {
  return (
    <div className={open ? "faq-item open" : "faq-item"}>
      <button className="faq-question" onClick={onClick} aria-expanded={open}>
        <span>{question}</span><ChevronDown size={19} />
      </button>
      <motion.div className="faq-answer-wrap" initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
        <p>{answer}</p>
      </motion.div>
    </div>
  );
}

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [expandedFeatures, setExpandedFeatures] = useState<number[]>([]);
  const reduce = useReducedMotion();

  return (
    <>
      <section className="hero hero-reference hero-exact">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-content hero-exact-content">
          <motion.div className="hero-copy hero-exact-copy" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.75, 0.25, 1] }}>
            <div className="hero-exact-kicker">A SIMPLE CONVERSATION STARTS HERE</div>
            <h1>What keeps taking<br /><span className="headline-green">you away from</span><br /><span className="headline-green">customers?</span></h1>
            <p className="hero-subtitle">Tell us about one repetitive job in your business. We’ll map what could be handled automatically and where a person should stay involved.</p>
            <div className="hero-actions">
              <a className="button-primary" href={bookingHref}>Book a free 15-min call <ArrowUpRight size={16}/></a><a className="button-secondary" href={whatsappHref} aria-disabled={!whatsappReady} title={whatsappReady ? "Open WhatsApp chat" : "Add your WhatsApp number in lib/site.ts before launch"}>Chat on WhatsApp <MessageCircle size={16}/></a>
            </div>
          </motion.div>
          <motion.div className="hero-visual hero-visual-reference hero-exact-visual" initial={reduce ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .12 }}>
            <AutomationScene />
          </motion.div>
        </div>
        <div className="hero-exact-stats">
          <div className="hero-exact-stat"><LogoMark size="sm" /><span><b>6</b><small>Automation systems</small></span></div>
          <div className="hero-exact-stat"><span><b>24/7</b><small>First response</small></span></div>
          <div className="hero-exact-stat"><span><b>You approve</b><small>Every answer</small></span></div>
          <div className="hero-exact-stat hero-exact-trust"><span><b>Built for UK</b><small>Local businesses</small></span></div>
        </div>
      </section>

      <section className="reference-panel reference-pricing" id="pricing">
        <div className="reference-panel-inner reference-two-column">
          <div className="reference-panel-copy">
            <div className="reference-kicker">A SMARTER WAY TO WORK <span /></div>
            <h2>Make room for<br /><em>better work.</em></h2>
            <p>Automate the busy work, focus on what matters, and let Calder Automation handle the rest.</p>
            <Link href="/solutions" className="reference-outline-button">Explore Our Solutions <ArrowRight size={16}/></Link>
          </div>
          <div className="pricing-art">
            <div className="pricing-glass-shape pricing-shape-one"/>
            <div className="pricing-glass-shape pricing-shape-two"/>
            <div className="pricing-growth-arrow"><ArrowUpRight size={150} strokeWidth={1.1}/></div>
            <div className="reference-price-card">
              <div className="reference-price-kicker"><i/> STARTER PLAN</div>
              <div className="reference-price"><strong>From {SITE.priceCurrency}{SITE.priceAmount}</strong><span>/month</span></div>
              <p>Start with one useful automation. Final scope agreed before work begins.</p>
              <div className="reference-price-benefits">
                <span><Check size={17}/> Automate routine tasks</span>
                <span><Check size={17}/> Keep enquiries organised</span>
                <span><Check size={17}/> Your team stays in control</span>
              </div>
              <a href="#contact-form" className="reference-price-button">Discuss your workflow <ArrowRight size={16}/></a>
              <small>Final scope and terms agreed before work begins.</small>
            </div>
          </div>
        </div>
      </section>


      <section className="reference-panel reference-features" id="features">
        <div className="reference-panel-inner reference-two-column">
          <div className="reference-panel-copy">
            <div className="reference-kicker">BUILT FOR YOUR BUSINESS <span /></div>
            <h2>From first hello<br /><em>to handled.</em></h2>
            <p>Imagine a customer reaching out after hours, instead of waiting until tomorrow. We help you respond, book, follow up and close more business — automatically.</p>
            <Link href="#approach" className="reference-outline-button">How We Work <ArrowRight size={16}/></Link>
          </div>
          <div className="feature-panel-card">
            <div className="feature-panel-head"><span><i/> AUTOMATION FEATURES</span><button type="button" onClick={() => setExpandedFeatures(expandedFeatures.length === 3 ? [] : [0,1,2])}>{expandedFeatures.length === 3 ? "COLLAPSE ALL" : "EXPAND ALL"}</button></div>
            <div className="feature-panel-list">
              {[
                {title:"Customer support automation",desc:"Instantly answer FAQs and handle common queries",detail:"Answers routine questions using information your business approves. Anything unusual or sensitive can be passed to a person.",Icon:MessageCircle},
                {title:"Lead management",desc:"Capture and nurture leads automatically",detail:"Collects new enquiry details, keeps them organised and prompts the right follow-up so promising customers are not forgotten.",Icon:Users},
                {title:"Appointment booking",desc:"Let customers book meetings 24/7",detail:"Collects service and preferred-time details, checks your booking rules and sends the request to your team or connected calendar.",Icon:CalendarCheck},
              ].map(({title,desc,detail,Icon},index)=>(
                <div className={expandedFeatures.includes(index) ? "feature-panel-row is-open" : "feature-panel-row"} key={title}>
                  <button type="button" className="feature-panel-trigger" aria-expanded={expandedFeatures.includes(index)} onClick={() => setExpandedFeatures(expandedFeatures.includes(index) ? expandedFeatures.filter((item) => item !== index) : [...expandedFeatures,index])}>
                    <span className={`feature-panel-icon feature-icon-${index}`}><Icon size={21}/></span>
                    <span className="feature-panel-text"><b>{title}</b><small>{desc}</small></span>
                    <span className="feature-panel-plus">{expandedFeatures.includes(index) ? "−" : "+"}</span>
                  </button>
                  {expandedFeatures.includes(index) && <p className="feature-panel-detail">{detail}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="local-intro" id="approach">
        <div className="section-shell local-intro-inner">
          <Reveal><div className="section-kicker">WHY THIS MATTERS</div></Reveal>
          <Reveal delay={0.08}><p className="intro-statement">A busy business needs fewer loose ends. <span>Fewer messages left waiting. Fewer booking details copied by hand. Fewer promising enquiries lost in a crowded inbox.</span></p></Reveal>
          <Reveal delay={0.16}><div className="intro-foot"><span className="intro-mark"><LogoMark size="sm" dark /></span><p>We bring practical AI into the background — so the customer experience stays personal and the busywork gets lighter.</p></div></Reveal>
        </div>
      </section>

      <section className="solutions-section section-pad" id="solutions">
        <div className="section-shell">
          <div className="section-heading-row">
            <Reveal><div><div className="section-kicker">WHAT WE TAKE OFF YOUR PLATE</div><h2>Small tasks.<br /><span className="text-muted">A calmer working day.</span></h2></div></Reveal>
            <Reveal delay={0.1}><p className="section-heading-note">Practical help with the jobs that keep coming back: answering common questions, collecting booking details and making sure enquiries reach the right person.</p></Reveal>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <Reveal key={service.number} delay={(index % 3) * 0.07}>
                  <Link href="/solutions" className="service-card">
                    <div className="service-card-top"><span>{service.number} / 06</span><span className="service-arrow"><ArrowUpRight size={17} /></span></div>
                    <div className="service-icon"><Icon size={22} strokeWidth={1.5} /></div>
                    <h3>{service.title}</h3>
                    
                    <p>{service.plain}</p>
                    <div className="service-tags">{service.outcomes.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}</div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal><div className="section-link-row"><span>ONE CLEAR SYSTEM. BUILT AROUND ONE REAL PROBLEM.</span><Link href="/solutions">See all solutions <ArrowUpRight size={15} /></Link></div></Reveal>
        </div>
      </section>


      <section className="sectors-section section-pad" id="sectors">
        <div className="section-shell">
          <div className="sectors-head">
            <Reveal><div className="section-kicker">BUILT AROUND LOCAL BUSINESS</div><h2>Local business.<br /><span className="text-muted">Smarter by design.</span></h2></Reveal>
            <Reveal delay={0.1}><p>Independent businesses have their own rhythm. We shape the automation around how your customers actually find you, ask questions and buy from you.</p></Reveal>
          </div>
          <div className="sector-grid">
            {sectors.map((sector, index) => {
              const Icon = sectorIcons[index];
              return (
                <Reveal key={sector.title} delay={index * 0.05}>
                  <div className="sector-card"><div className="sector-icon"><Icon size={19} strokeWidth={1.55} /></div><div><h3>{sector.title}</h3><p>{sector.detail}</p></div><span className="sector-no">0{index + 1}</span></div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="section-shell">
          <Reveal><div className="section-kicker">HOW WE WORK</div><h2>A clear plan.<br /><span className="text-muted">No black box.</span></h2></Reveal>
          <div className="process-line">
            {[
              { no: "01", title: "Understand", body: "We map the repetitive tasks, customer questions and handovers that slow things down." },
              { no: "02", title: "Design", body: "We plan a practical workflow around your business, your tools and your preferred way of working." },
              { no: "03", title: "Build", body: "We configure, connect and test the system against real scenarios before it is put to work." },
              { no: "04", title: "Improve", body: "We refine the workflow as your team uses it and new needs become clear." },
            ].map(step => (
              <Reveal key={step.no}><div className="process-step"><span className="process-no">{step.no}</span><div className="process-node"><span /></div><h3>{step.title}</h3><p>{step.body}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>


      <section className="faq-section section-pad">
        <div className="section-shell faq-layout">
          <Reveal><div className="section-kicker">BEFORE YOU GET STARTED</div><h2>A few things<br /><span className="text-muted">worth knowing.</span></h2><p className="faq-aside">Not sure where AI fits into your business? Start with the practical questions.</p></Reveal>
          <Reveal delay={0.1}>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <FAQItem key={faq.question} {...faq} open={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? null : index)} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>


      <section className="contact-section section-pad" id="contact-form">
        <div className="section-shell contact-section-grid">
          <div><div className="section-kicker">LET'S MAKE WORK EASIER</div><h2>Start with one<br/><span className="text-muted">repetitive task.</span></h2><p>Tell us what keeps taking time away from customers. We’ll review the workflow and come back with a practical next step.</p></div>
          <ContactForm />
        </div>
      </section>
      <section className="section-shell"><TestimonialPlaceholder /></section>

    </>
  );
}