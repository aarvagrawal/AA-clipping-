import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle, Headphones, CalendarCheck, Zap, Network, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactLink } from "@/components/ContactLink";
import { services, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI automation solutions for local businesses",
  description: "Explore XCompany's WhatsApp AI reception, customer support, booking flows, lead follow-ups and custom business automation.",
};

const icons = [MessageCircle, Headphones, CalendarCheck, Zap, Network, Sparkles];

export default function SolutionsPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-grid" />
        <div className="section-shell subpage-hero-inner">
          <Reveal>
            <div className="section-kicker">XCOMPANY / SOLUTIONS</div>
            <h1>Automation<br /><span className="text-muted">with a job to do.</span></h1>
            <p>Not technology for the sake of it. Practical automation for the conversations, admin and follow-ups that keep your business moving.</p>
            <div className="subpage-hero-meta"><span>01 — 06 / SYSTEMS</span><span>DESIGNED AROUND YOUR BUSINESS</span></div>
          </Reveal>
        </div>
      </section>
      <section className="solutions-detail section-pad">
        <div className="section-shell">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={service.number}>
                <article className="solution-detail-card">
                  <div className="solution-detail-index">{service.number}<span> / 06</span></div>
                  <div className="solution-detail-icon"><Icon size={23} /></div>
                  <div className="solution-detail-main">
                    <h2>{service.title}</h2>
                    <p className="solution-short">{service.short}</p>
                    <p>{service.plain}</p>
                    <div className="solution-example"><span>HOW THAT LOOKS</span><p>{service.example}</p></div>
                    <div className="solution-tags">{service.outcomes.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry about " + service.title)}`} className="solution-enquire" aria-label={`Email about ${service.title}`}><ArrowUpRight size={19} /></a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="solution-note-section">
        <div className="section-shell solution-note">
          <div><div className="section-kicker">NO ONE-SIZE-FITS-ALL SETUPS</div><h2>Your process first.<br /><span className="text-lime">The technology second.</span></h2></div>
          <p>We begin with the part of the day that feels unnecessarily repetitive. Then we shape a system around it — with clear limits, sensible handovers and your team still in control.</p>
        </div>
      </section>
      <section className="subpage-end section-pad">
        <div className="section-shell subpage-end-inner">
          <div><span className="section-kicker">START WITH ONE USEFUL CHANGE</span><h2>What could you<br /><span className="text-muted">hand over?</span></h2></div>
          <ContactLink className="button-primary" label="Email XCompany" />
        </div>
      </section>
    </>
  );
}