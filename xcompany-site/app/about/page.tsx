import type { Metadata } from "next";
import { HeartHandshake, Lightbulb, ShieldCheck, Workflow } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactLink } from "@/components/ContactLink";

export const metadata: Metadata = {
  title: "About XCompany",
  description: "XCompany builds thoughtful AI automation for independent businesses across the UK.",
};

const principles = [
  { icon: HeartHandshake, title: "Keep it human", body: "Automation should make it easier to look after customers, not make every interaction feel robotic." },
  { icon: Lightbulb, title: "Solve the real problem", body: "We start with the task that costs time and attention, then choose technology that genuinely helps." },
  { icon: ShieldCheck, title: "Know when to hand over", body: "Good systems have boundaries. People stay involved where judgement, care or context matters." },
  { icon: Workflow, title: "Make it fit", body: "Your business already has a way of working. The system should support it, not force you into a complicated new one." },
];

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero about-hero">
        <div className="subpage-hero-grid" />
        <div className="section-shell subpage-hero-inner">
          <Reveal>
            <div className="section-kicker">XCOMPANY / ABOUT</div>
            <h1>Less admin.<br /><span className="text-muted">More human time.</span></h1>
            <p>Independent businesses deserve the same operational breathing room as much bigger organisations — without the unnecessary complexity.</p>
            <div className="subpage-hero-meta"><span>BUILT FOR INDEPENDENT BUSINESS</span><span>ROOTED IN PRACTICALITY</span></div>
          </Reveal>
        </div>
      </section>
      <section className="about-story section-pad">
        <div className="section-shell about-story-grid">
          <Reveal><div className="section-kicker">A DIFFERENT WAY TO THINK ABOUT AI</div><div className="about-stamp"><span>THE PRINCIPLE</span><b>Technology should make the human part of business easier.</b><i>PEOPLE FIRST · PRACTICAL BY DESIGN</i></div></Reveal>
          <Reveal delay={0.12}>
            <div>
              <h2>Less time managing tools.<br /><span className="text-muted">More time running your business.</span></h2>
              <p>For a local business, a missed message can mean a missed opportunity. A full inbox can slow down a great team. And small admin jobs have a way of taking over the day.</p>
              <p>XCompany exists to make those moments easier. We design AI receptionists and connected workflows that handle repeatable tasks, organise information and bring your team in when a person is needed.</p>
              <p>Our focus is simple: practical systems, clear communication and technology that works quietly in the background.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="principles-section section-pad">
        <div className="section-shell">
          <Reveal><div className="section-kicker">WHAT GUIDES THE WORK</div><h2>Smart systems.<br /><span className="text-muted">Sensible principles.</span></h2></Reveal>
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="principle-card"><span><Icon size={21} /></span><h3>{title}</h3><p>{body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="about-cta">
        <div className="section-shell about-cta-inner">
          <div><div className="section-kicker">LET'S MAKE THE EVERYDAY EASIER</div><h2>Good technology<br /><span className="text-lime">should feel simple.</span></h2></div>
          <ContactLink className="button-primary" label="Email XCompany" />
        </div>
      </section>
    </>
  );
}